import type {
  ChannelDeliveryResult,
  ConsultationInput,
} from "../consultation-schema";

export async function sendOptionalWebhook(
  data: ConsultationInput,
  leadId: string,
  submittedAtIso: string
): Promise<ChannelDeliveryResult> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return {
      channel: "webhook",
      status: "skipped",
      detail: "LEAD_WEBHOOK_URL not configured",
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leadId,
        submittedAt: submittedAtIso,
        fullName: data.fullName,
        clinicName: data.clinicName,
        phone: data.phone,
        email: data.email,
        interest: data.interest,
        chairCount: data.chairCount,
        message: data.message,
        locale: data.locale,
      }),
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      return {
        channel: "webhook",
        status: "failed",
        detail: `Webhook HTTP ${response.status}`,
      };
    }

    return { channel: "webhook", status: "sent" };
  } catch (error) {
    return {
      channel: "webhook",
      status: "failed",
      detail: error instanceof Error ? error.message : "Webhook failed",
    };
  }
}
