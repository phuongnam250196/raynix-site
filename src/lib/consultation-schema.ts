import { z } from "zod";

export const INTEREST_KEYS = [
  "software_demo",
  "sensor_bundle",
  "pacs_pms_integration",
  "distributor",
] as const;

export const CHAIR_COUNTS = ["", "1-2", "3-5", "6-10", "10+"] as const;

export const consultationSchema = z.object({
  fullName: z.string().trim().min(2, "fullName").max(100, "fullName"),
  clinicName: z.string().trim().min(2, "clinicName").max(150, "clinicName"),
  phone: z
    .string()
    .trim()
    .min(7, "phone")
    .max(25, "phone")
    .regex(/^[0-9+\-()\s.]+$/, "phone"),
  email: z.string().trim().email("email").max(160, "email"),
  interest: z.enum(INTEREST_KEYS, { message: "interest" }),
  chairCount: z.enum(CHAIR_COUNTS).optional().default(""),
  message: z.string().trim().max(1500).optional().default(""),
  locale: z.enum(["vi", "en", "zh"]).default("vi"),
  website: z.string().max(200).optional().default(""),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

export interface ChannelDeliveryResult {
  channel: "telegram" | "smtp" | "webhook";
  status: "sent" | "skipped" | "failed";
  detail?: string;
}
