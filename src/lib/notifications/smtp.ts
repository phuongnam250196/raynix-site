import nodemailer from "nodemailer";
import type {
  ChannelDeliveryResult,
  ConsultationInput,
} from "../consultation-schema";
import { getDictionary } from "@/i18n/get-dictionary";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getAutoReplyCopy(
  data: ConsultationInput,
  leadId: string,
  interestLabel: string
): { subject: string; html: string; text: string } {
  const contactHotline = process.env.NEXT_PUBLIC_HOTLINE || "+84 28 3890 4218";
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@raynix.vn";

  if (data.locale === "en") {
    return {
      subject: `[Raynix] Consultation Request Confirmed (${leadId})`,
      text: [
        `Hello ${data.fullName},`,
        "",
        `Thank you for contacting Raynix Dental Imaging. We have received your consultation request (${leadId}) for ${data.clinicName}.`,
        `Selected topic: ${interestLabel}`,
        "",
        `Our technical team will reach out shortly via ${data.phone} or email.`,
        `Need urgent assistance? Hotline: ${contactHotline} | Email: ${contactEmail}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;background:#111215;color:#E8EEF8;padding:24px;border-radius:12px;">
          <h2 style="margin:0 0 12px;color:#88A8F2;">Raynix Dental Imaging</h2>
          <p>Hello <strong>${escapeHtml(data.fullName)}</strong>,</p>
          <p>Thank you for reaching out. We have logged your consultation request for <strong>${escapeHtml(data.clinicName)}</strong>.</p>
          <div style="background:#16181C;border:1px solid #31394D;padding:14px;border-radius:8px;margin:16px 0;">
            <div><strong>Reference ID:</strong> ${escapeHtml(leadId)}</div>
            <div><strong>Interest:</strong> ${escapeHtml(interestLabel)}</div>
            <div><strong>Contact Phone:</strong> ${escapeHtml(data.phone)}</div>
          </div>
          <p style="color:#9AA5B8;font-size:13px;">Direct support: ${escapeHtml(contactHotline)} &middot; ${escapeHtml(contactEmail)}</p>
        </div>
      `,
    };
  }

  if (data.locale === "zh") {
    return {
      subject: `[Raynix] 已收到您的咨询申请 (${leadId})`,
      text: [
        `您好 ${data.fullName}：`,
        "",
        `感谢您联系 Raynix 口腔影像团队。我们已收到 ${data.clinicName} 的咨询申请 (${leadId})。`,
        `咨询意向：${interestLabel}`,
        "",
        `我们的技术顾问将尽快通过 ${data.phone} 或电子邮件与您联系。`,
        `如需加急联系：热线 ${contactHotline} | 邮箱 ${contactEmail}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;background:#111215;color:#E8EEF8;padding:24px;border-radius:12px;">
          <h2 style="margin:0 0 12px;color:#88A8F2;">Raynix Dental Imaging</h2>
          <p>您好 <strong>${escapeHtml(data.fullName)}</strong>，</p>
          <p>感谢您联系 Raynix。我们已受理来自 <strong>${escapeHtml(data.clinicName)}</strong> 的演示与方案咨询请求。</p>
          <div style="background:#16181C;border:1px solid #31394D;padding:14px;border-radius:8px;margin:16px 0;">
            <div><strong>受理编号：</strong> ${escapeHtml(leadId)}</div>
            <div><strong>咨询意向：</strong> ${escapeHtml(interestLabel)}</div>
            <div><strong>联系电话：</strong> ${escapeHtml(data.phone)}</div>
          </div>
          <p style="color:#9AA5B8;font-size:13px;">直接联系方式：${escapeHtml(contactHotline)} &middot; ${escapeHtml(contactEmail)}</p>
        </div>
      `,
    };
  }

  return {
    subject: `[Raynix] Xác nhận tiếp nhận yêu cầu tư vấn (${leadId})`,
    text: [
      `Xin chào ${data.fullName},`,
      "",
      `Cảm ơn bạn đã liên hệ Raynix Dental Imaging. Chúng tôi đã tiếp nhận yêu cầu tư vấn (${leadId}) cho đơn vị ${data.clinicName}.`,
      `Nội dung quan tâm: ${interestLabel}`,
      "",
      `Đội ngũ kỹ thuật Raynix sẽ liên hệ lại với bạn qua số ${data.phone} hoặc email trong thời gian sớm nhất.`,
      `Hỗ trợ trực tiếp: Hotline ${contactHotline} | Email ${contactEmail}`,
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;background:#111215;color:#E8EEF8;padding:24px;border-radius:12px;">
        <h2 style="margin:0 0 12px;color:#88A8F2;">Raynix Dental Imaging</h2>
        <p>Xin chào <strong>${escapeHtml(data.fullName)}</strong>,</p>
        <p>Cảm ơn bạn đã quan tâm đến giải pháp Raynix. Chúng tôi đã ghi nhận yêu cầu tư vấn cho <strong>${escapeHtml(data.clinicName)}</strong>.</p>
        <div style="background:#16181C;border:1px solid #31394D;padding:14px;border-radius:8px;margin:16px 0;">
          <div><strong>Mã tiếp nhận:</strong> ${escapeHtml(leadId)}</div>
          <div><strong>Nhu cầu:</strong> ${escapeHtml(interestLabel)}</div>
          <div><strong>Số điện thoại:</strong> ${escapeHtml(data.phone)}</div>
        </div>
        <p style="color:#9AA5B8;font-size:13px;">Kênh hỗ trợ trực tiếp: ${escapeHtml(contactHotline)} &middot; ${escapeHtml(contactEmail)}</p>
      </div>
    `,
  };
}

export async function sendSmtpNotifications(
  data: ConsultationInput,
  leadId: string,
  submittedAtIso: string
): Promise<ChannelDeliveryResult> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const toEmail = process.env.CONSULTATION_TO_EMAIL?.trim();

  if (!host || !user || !pass || !toEmail) {
    return {
      channel: "smtp",
      status: "skipped",
      detail: "SMTP env vars not configured",
    };
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const fromAddress =
    process.env.SMTP_FROM?.trim() || `Raynix Dental Imaging <${user}>`;
  const sendAutoReply = process.env.SMTP_SEND_CUSTOMER_AUTOREPLY !== "false";

  const dict = getDictionary(data.locale);
  const interestLabel = dict.consultation.form.interests[data.interest];

  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 587,
    secure,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: toEmail,
      replyTo: data.email,
      subject: `[Raynix Lead ${leadId}] ${data.clinicName} — ${data.fullName}`,
      text: [
        `Lead ID: ${leadId}`,
        `Locale: ${data.locale.toUpperCase()}`,
        `Full Name: ${data.fullName}`,
        `Clinic: ${data.clinicName}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Interest: ${interestLabel}`,
        `Chair Count: ${data.chairCount || "-"}`,
        `Notes: ${data.message || "-"}`,
        `Submitted At: ${submittedAtIso}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;background:#111215;color:#E8EEF8;padding:24px;border-radius:12px;">
          <h2 style="margin:0 0 8px;color:#88A8F2;">New Raynix Consultation Lead</h2>
          <p style="margin:0 0 16px;color:#9AA5B8;">Reference: <strong>${escapeHtml(leadId)}</strong> &middot; Language: ${escapeHtml(data.locale.toUpperCase())}</p>
          <table style="width:100%;border-collapse:collapse;background:#16181C;border:1px solid #31394D;">
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Full Name</td><td style="padding:10px;border-bottom:1px solid #252A36;"><strong>${escapeHtml(data.fullName)}</strong></td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Clinic</td><td style="padding:10px;border-bottom:1px solid #252A36;">${escapeHtml(data.clinicName)}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Phone / Zalo</td><td style="padding:10px;border-bottom:1px solid #252A36;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Email</td><td style="padding:10px;border-bottom:1px solid #252A36;">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Interest</td><td style="padding:10px;border-bottom:1px solid #252A36;">${escapeHtml(interestLabel)}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid #252A36;color:#9AA5B8;">Chairs</td><td style="padding:10px;border-bottom:1px solid #252A36;">${escapeHtml(data.chairCount || "-")}</td></tr>
            <tr><td style="padding:10px;color:#9AA5B8;vertical-align:top;">Notes</td><td style="padding:10px;white-space:pre-wrap;">${escapeHtml(data.message || "-")}</td></tr>
          </table>
          <p style="margin:16px 0 0;font-size:12px;color:#6A758A;">Timestamp: ${escapeHtml(submittedAtIso)}</p>
        </div>
      `,
    });

    if (sendAutoReply) {
      const autoReply = getAutoReplyCopy(data, leadId, interestLabel);
      await transporter
        .sendMail({
          from: fromAddress,
          to: data.email,
          subject: autoReply.subject,
          text: autoReply.text,
          html: autoReply.html,
        })
        .catch((err) => {
          console.warn("[raynix-smtp] Customer auto-reply failed:", err);
        });
    }

    return { channel: "smtp", status: "sent" };
  } catch (error) {
    return {
      channel: "smtp",
      status: "failed",
      detail: error instanceof Error ? error.message : "SMTP send failed",
    };
  }
}
