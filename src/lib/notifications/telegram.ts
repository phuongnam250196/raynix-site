import type {
  ChannelDeliveryResult,
  ConsultationInput,
} from "../consultation-schema";
import { getDictionary } from "@/i18n/get-dictionary";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function sendTelegramNotification(
  data: ConsultationInput,
  leadId: string,
  submittedAtIso: string
): Promise<ChannelDeliveryResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return {
      channel: "telegram",
      status: "skipped",
      detail: "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID",
    };
  }

  const dict = getDictionary(data.locale);
  const interestLabel = dict.consultation.form.interests[data.interest];

  const lines = [
    `<b>[Raynix] New Consultation Request</b>`,
    `<b>ID:</b> <code>${escapeHtml(leadId)}</code>`,
    `<b>Locale:</b> ${escapeHtml(data.locale.toUpperCase())}`,
    `<b>Name:</b> ${escapeHtml(data.fullName)}`,
    `<b>Clinic:</b> ${escapeHtml(data.clinicName)}`,
    `<b>Phone:</b> ${escapeHtml(data.phone)}`,
    `<b>Email:</b> ${escapeHtml(data.email)}`,
    `<b>Interest:</b> ${escapeHtml(interestLabel)}`,
    data.chairCount
      ? `<b>Chairs:</b> ${escapeHtml(data.chairCount)}`
      : null,
    data.message
      ? `<b>Notes:</b>\n${escapeHtml(data.message)}`
      : null,
    `<b>Time:</b> ${escapeHtml(submittedAtIso)}`,
  ].filter(Boolean);

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join("\n"),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(10_000),
      }
    );

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      return {
        channel: "telegram",
        status: "failed",
        detail: `Telegram HTTP ${response.status}: ${errorText.slice(0, 180)}`,
      };
    }

    return { channel: "telegram", status: "sent" };
  } catch (error) {
    return {
      channel: "telegram",
      status: "failed",
      detail: error instanceof Error ? error.message : "Telegram request failed",
    };
  }
}
