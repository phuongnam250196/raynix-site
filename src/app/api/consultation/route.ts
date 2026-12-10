import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  consultationSchema,
  type ChannelDeliveryResult,
} from "@/lib/consultation-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendTelegramNotification } from "@/lib/notifications/telegram";
import { sendSmtpNotifications } from "@/lib/notifications/smtp";
import { sendOptionalWebhook } from "@/lib/notifications/webhook";

function generateLeadId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `RNX-${y}${m}${d}-${suffix}`;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

const MAX_PAYLOAD_BYTES = 16 * 1024;

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, code: "PAYLOAD_TOO_LARGE" },
        { status: 413 }
      );
    }
  }

  let rawBody: unknown;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, code: "PAYLOAD_TOO_LARGE" },
        { status: 413 }
      );
    }
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const parsed = consultationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const leadId = generateLeadId();

  // Silent honeypot trap for automated spam bots
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, leadId }, { status: 200 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        retryAfterSeconds: rate.retryAfterSeconds,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const submittedAtIso = new Date().toISOString();

  const settled = await Promise.allSettled([
    sendTelegramNotification(data, leadId, submittedAtIso),
    sendSmtpNotifications(data, leadId, submittedAtIso),
    sendOptionalWebhook(data, leadId, submittedAtIso),
  ]);

  const channels: ChannelDeliveryResult[] = settled.map((result, idx) => {
    if (result.status === "fulfilled") {
      return result.value;
    }
    const channelNames = ["telegram", "smtp", "webhook"] as const;
    return {
      channel: channelNames[idx] ?? "smtp",
      status: "failed",
      detail:
        result.reason instanceof Error
          ? result.reason.message
          : "Unhandled delivery error",
    };
  });

  const sentCount = channels.filter((c) => c.status === "sent").length;
  const skippedCount = channels.filter((c) => c.status === "skipped").length;
  const failedChannels = channels.filter((c) => c.status === "failed");

  if (failedChannels.length > 0) {
    console.error("[raynix-consultation] Channel delivery errors:", {
      leadId,
      failedChannels,
    });
  }

  if (sentCount > 0) {
    return NextResponse.json(
      {
        ok: true,
        leadId,
        mode: "live",
      },
      { status: 200 }
    );
  }

  if (skippedCount === channels.length) {
    console.info("[raynix-consultation] Preview capture (channels unconfigured):", {
      leadId,
      submittedAtIso,
      fullName: data.fullName,
      clinicName: data.clinicName,
      phone: data.phone,
      email: data.email,
      interest: data.interest,
      chairCount: data.chairCount,
      locale: data.locale,
    });
    return NextResponse.json(
      {
        ok: true,
        leadId,
        mode: "preview",
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      code: "DELIVERY_FAILED",
      leadId,
    },
    { status: 502 }
  );
}
