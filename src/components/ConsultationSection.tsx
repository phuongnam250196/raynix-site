"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Buildings,
  ChatCircleDots,
  CheckCircle,
  Cpu,
  Database,
  EnvelopeSimple,
  Handshake,
  MonitorPlay,
  Phone,
  PhoneCall,
  ShieldCheck,
  User,
  WarningCircle,
} from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary, InterestKey } from "@/i18n/types";
import {
  INTEREST_KEYS,
  consultationSchema,
} from "@/lib/consultation-schema";
import { MagneticButton } from "./motion/MagneticButton";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./motion/Reveal";

interface ConsultationSectionProps {
  locale: Locale;
  dict: Dictionary["consultation"];
  contactInfo: {
    hotline: string;
    zaloUrl: string;
    email: string;
  };
}

type FieldErrorKey =
  | "fullName"
  | "clinicName"
  | "phone"
  | "email"
  | "interest";

interface SuccessState {
  leadId: string;
  mode: "live" | "preview";
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function ConsultationSection({
  locale,
  dict,
  contactInfo,
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<InterestKey>("software_demo");
  const [chairCount, setChairCount] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<FieldErrorKey, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const chairChoices = dict.form.chairOptions.filter((opt) => opt.value !== "");

  const getInterestIcon = (key: InterestKey, active: boolean) => {
    const colorClass = active ? "text-[#88A8F2]" : "text-[#9AA5B8]";
    switch (key) {
      case "software_demo":
        return <MonitorPlay size={20} weight="duotone" className={colorClass} />;
      case "sensor_bundle":
        return <Cpu size={20} weight="duotone" className={colorClass} />;
      case "pacs_pms_integration":
        return <Database size={20} weight="duotone" className={colorClass} />;
      case "distributor":
        return <Handshake size={20} weight="duotone" className={colorClass} />;
    }
  };

  const resetForm = () => {
    setFullName("");
    setClinicName("");
    setPhone("");
    setEmail("");
    setInterest("software_demo");
    setChairCount("");
    setMessage("");
    setWebsite("");
    setFieldErrors({});
    setSubmitError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      fullName,
      clinicName,
      phone,
      email,
      interest,
      chairCount,
      message,
      locale,
      website,
    };

    const parsed = consultationSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Partial<Record<FieldErrorKey, string>> = {};
      const flattened = parsed.error.flatten().fieldErrors;
      if (flattened.fullName) nextErrors.fullName = dict.form.errors.fullName;
      if (flattened.clinicName)
        nextErrors.clinicName = dict.form.errors.clinicName;
      if (flattened.phone) nextErrors.phone = dict.form.errors.phone;
      if (flattened.email) nextErrors.email = dict.form.errors.email;
      if (flattened.interest) nextErrors.interest = dict.form.errors.interest;
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const externalApiUrl =
      process.env.NEXT_PUBLIC_CONSULTATION_API_URL?.trim() || "";
    const isStaticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";

    if (isStaticDemo && !externalApiUrl) {
      await new Promise((r) => setTimeout(r, 350));
      const demoId = `RNX-DEMO-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;
      setSuccess({ leadId: demoId, mode: "preview" });
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(externalApiUrl || "/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        leadId?: string;
        mode?: "live" | "preview";
        fieldErrors?: Record<string, string[]>;
      } | null;

      if (!response.ok || !body?.ok) {
        if (response.status === 429 || body?.code === "RATE_LIMITED") {
          setSubmitError(dict.form.errors.rateLimit);
          return;
        }
        if (response.status === 400 && body?.fieldErrors) {
          const serverErrors: Partial<Record<FieldErrorKey, string>> = {};
          if (body.fieldErrors.fullName)
            serverErrors.fullName = dict.form.errors.fullName;
          if (body.fieldErrors.clinicName)
            serverErrors.clinicName = dict.form.errors.clinicName;
          if (body.fieldErrors.phone)
            serverErrors.phone = dict.form.errors.phone;
          if (body.fieldErrors.email)
            serverErrors.email = dict.form.errors.email;
          if (body.fieldErrors.interest)
            serverErrors.interest = dict.form.errors.interest;
          setFieldErrors(serverErrors);
          return;
        }

        setSubmitError(dict.form.errors.generic);
        return;
      }

      setSuccess({
        leadId: body.leadId || "RNX-CONFIRMED",
        mode: body.mode === "preview" ? "preview" : "live",
      });
    } catch {
      setSubmitError(dict.form.errors.generic);
    } finally {
      setSubmitting(false);
    }
  };

  const iconInputClass =
    "w-full rounded-xl bg-[#0B0D11] border border-[#31394D] pl-10 pr-3.5 py-2.5 text-[15px] text-[#E8EEF8] placeholder:text-[#6A758A] focus:outline-none focus:border-[#7C9CE6] focus:ring-1 focus:ring-[#7C9CE6] transition-colors";

  const selectedChairLabel = chairChoices.find(
    (c) => c.value === chairCount
  )?.label;

  return (
    <section
      id="consultation"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#111215]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          index="06"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        {/* Interactive Clinical Concierge Card */}
        <Reveal delay={0.08}>
          <div className="double-bezel-outer">
            <div className="double-bezel-inner p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="concierge-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="py-6 max-w-xl mx-auto text-center space-y-6"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                      <CheckCircle size={30} weight="duotone" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-[#E8EEF8]">
                        {dict.form.success.title}
                      </h3>
                      <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                        {dict.form.success.description}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#0B0D11] border border-[#31394D] p-4 flex items-center justify-between gap-3">
                      <span className="text-sm uppercase tracking-wider text-[#9AA5B8] font-mono">
                        {dict.form.success.referenceLabel}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#88A8F2]">
                        {success.leadId}
                      </span>
                    </div>

                    {success.mode === "preview" && (
                      <p className="text-sm text-[#F59E0B] bg-[#33240C]/60 border border-[#F59E0B]/30 rounded-xl p-3.5 leading-relaxed text-left">
                        {dict.form.success.previewNote}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-full bg-[#1D2025] hover:bg-[#22262E] active:scale-[0.98] border border-[#31394D] text-sm font-semibold text-[#E8EEF8] transition-colors"
                    >
                      {dict.form.success.newRequestBtn}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="concierge-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-8"
                  >
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="raynix-website-field">Website</label>
                      <input
                        id="raynix-website-field"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    {/* Step 1: Visual Solution Selector Cards + Chair Scale Pills */}
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-[#88A8F2]">
                          {dict.concierge.stepNeedLabel}
                        </span>
                        {fieldErrors.interest && (
                          <span className="text-sm text-[#F43F5E]">
                            {fieldErrors.interest}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {INTEREST_KEYS.map((key) => {
                          const active = interest === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setInterest(key)}
                              aria-pressed={active}
                              className={`relative text-left p-4 rounded-2xl border transition-[border-color,transform] duration-200 active:scale-[0.99] ${
                                active
                                  ? "border-[#4262B8]"
                                  : "border-[#252A36] bg-[#0B0D11]/85 hover:border-[#31394D]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="consultationInterestRing"
                                  transition={{
                                    type: "spring",
                                    stiffness: 320,
                                    damping: 30,
                                  }}
                                  className="absolute inset-0 rounded-2xl bg-[#122252]/90 border border-[#4262B8] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                                />
                              )}

                              <div className="relative z-10 flex items-start gap-3.5">
                                <div
                                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                                    active
                                      ? "bg-[#0A1128] border-[#4262B8]"
                                      : "bg-[#16181C] border-[#252A36]"
                                  }`}
                                >
                                  {getInterestIcon(key, active)}
                                </div>

                                <div className="flex-1 min-w-0 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[15px] font-semibold text-[#E8EEF8]">
                                      {dict.form.interests[key]}
                                    </span>
                                    <span className="w-5 h-5 shrink-0 flex items-center justify-center">
                                      {active ? (
                                        <CheckCircle
                                          size={18}
                                          weight="fill"
                                          className="text-[#10B981]"
                                        />
                                      ) : (
                                        <span
                                          aria-hidden="true"
                                          className="w-4 h-4 rounded-full border border-[#31394D]"
                                        />
                                      )}
                                    </span>
                                  </div>
                                  <p className="text-sm text-[#9AA5B8] leading-relaxed">
                                    {dict.concierge.interestDescriptions[key]}
                                  </p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#E8EEF8]">
                            {dict.form.chairCountLabel}
                          </span>
                          <span className="text-sm text-[#6A758A]">
                            ({dict.form.chairCountOptional})
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {chairChoices.map((opt) => {
                            const selected = chairCount === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() =>
                                  setChairCount((prev) =>
                                    prev === opt.value ? "" : opt.value
                                  )
                                }
                                aria-pressed={selected}
                                className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-colors active:scale-[0.97] ${
                                  selected
                                    ? "bg-[#122252] border-[#4262B8] text-[#E8EEF8]"
                                    : "bg-[#0B0D11] border-[#252A36] text-[#9AA5B8] hover:text-[#E8EEF8] hover:border-[#31394D]"
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-[#252A36]" />

                    {/* Step 2: Icon-Anchored Contact Inputs */}
                    <div className="space-y-5">
                      <div className="font-mono text-sm font-semibold text-[#88A8F2]">
                        {dict.concierge.stepDetailsLabel}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="fullName"
                            className="text-sm font-semibold text-[#E8EEF8]"
                          >
                            {dict.form.fullNameLabel} *
                          </label>
                          <div className="relative">
                            <User
                              size={16}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A758A]"
                            />
                            <input
                              id="fullName"
                              name="fullName"
                              type="text"
                              required
                              aria-invalid={Boolean(fieldErrors.fullName)}
                              aria-describedby={
                                fieldErrors.fullName ? "err-fullName" : undefined
                              }
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder={dict.form.fullNamePlaceholder}
                              className={iconInputClass}
                            />
                          </div>
                          {fieldErrors.fullName && (
                            <p id="err-fullName" className="text-sm text-[#F43F5E]">
                              {fieldErrors.fullName}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="clinicName"
                            className="text-sm font-semibold text-[#E8EEF8]"
                          >
                            {dict.form.clinicNameLabel} *
                          </label>
                          <div className="relative">
                            <Buildings
                              size={16}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A758A]"
                            />
                            <input
                              id="clinicName"
                              name="clinicName"
                              type="text"
                              required
                              aria-invalid={Boolean(fieldErrors.clinicName)}
                              aria-describedby={
                                fieldErrors.clinicName
                                  ? "err-clinicName"
                                  : undefined
                              }
                              value={clinicName}
                              onChange={(e) => setClinicName(e.target.value)}
                              placeholder={dict.form.clinicNamePlaceholder}
                              className={iconInputClass}
                            />
                          </div>
                          {fieldErrors.clinicName && (
                            <p
                              id="err-clinicName"
                              className="text-sm text-[#F43F5E]"
                            >
                              {fieldErrors.clinicName}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="phone"
                            className="text-sm font-semibold text-[#E8EEF8]"
                          >
                            {dict.form.phoneLabel} *
                          </label>
                          <div className="relative">
                            <Phone
                              size={16}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A758A]"
                            />
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              aria-invalid={Boolean(fieldErrors.phone)}
                              aria-describedby={
                                fieldErrors.phone ? "err-phone" : undefined
                              }
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder={dict.form.phonePlaceholder}
                              className={iconInputClass}
                            />
                          </div>
                          {fieldErrors.phone && (
                            <p id="err-phone" className="text-sm text-[#F43F5E]">
                              {fieldErrors.phone}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="email"
                            className="text-sm font-semibold text-[#E8EEF8]"
                          >
                            {dict.form.emailLabel} *
                          </label>
                          <div className="relative">
                            <EnvelopeSimple
                              size={16}
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A758A]"
                            />
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              aria-invalid={Boolean(fieldErrors.email)}
                              aria-describedby={
                                fieldErrors.email ? "err-email" : undefined
                              }
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder={dict.form.emailPlaceholder}
                              className={iconInputClass}
                            />
                          </div>
                          <span className="text-sm text-[#6A758A]">
                            {dict.form.emailHelper}
                          </span>
                          {fieldErrors.email && (
                            <p id="err-email" className="text-sm text-[#F43F5E]">
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="message"
                          className="text-sm font-semibold text-[#E8EEF8]"
                        >
                          {dict.form.messageLabel}
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={2}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={dict.form.messagePlaceholder}
                          className="w-full rounded-xl bg-[#0B0D11] border border-[#31394D] px-3.5 py-2.5 text-[15px] text-[#E8EEF8] placeholder:text-[#6A758A] focus:outline-none focus:border-[#7C9CE6] focus:ring-1 focus:ring-[#7C9CE6] transition-colors"
                        />
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl bg-[#331520] border border-[#9F1239] p-3.5 text-sm text-[#E8EEF8]"
                      >
                        <WarningCircle
                          size={18}
                          className="text-[#F43F5E] shrink-0 mt-0.5"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Summary Strip + Button-in-Button Rounded Pill CTA */}
                    <div className="rounded-2xl bg-[#0B0D11] border border-[#252A36] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-[#E8EEF8]">
                          <ShieldCheck
                            size={16}
                            weight="duotone"
                            className="text-[#10B981] shrink-0"
                          />
                          <span className="font-mono text-[#9AA5B8]">
                            {dict.concierge.selectedSummaryPrefix}:
                          </span>
                          <strong className="font-semibold text-[#88A8F2]">
                            {dict.form.interests[interest]}
                          </strong>
                          {selectedChairLabel && (
                            <span className="font-mono text-[#9AA5B8]">
                              · {selectedChairLabel}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#6A758A]">
                          {dict.form.privacyNote}
                        </p>
                      </div>

                      <MagneticButton className="w-full md:w-auto shrink-0">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="group w-full md:w-auto inline-flex items-center justify-between md:justify-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#122252] hover:bg-[#1A306E] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.97] border border-[#4262B8] text-sm sm:text-[15px] font-semibold text-[#E8EEF8] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                        >
                          <span>
                            {submitting
                              ? dict.form.submittingLabel
                              : dict.form.submitLabel}
                          </span>
                          <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                            <ArrowUpRight size={16} weight="bold" />
                          </span>
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Bottom Direct-Action Strip */}
        <Reveal delay={0.12}>
          <div className="rounded-2xl bg-[#14161B] border border-[#252A36] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-[#252A36]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-semibold text-[#88A8F2]">
                  {dict.directChannelsTitle}
                </span>
                <span className="text-sm font-mono px-2.5 py-0.5 rounded-full bg-[#122252]/70 border border-[#4262B8]/60 text-[#88A8F2]">
                  {dict.concierge.liveBadge}
                </span>
              </div>
              <div className="text-sm text-[#9AA5B8]">{dict.hoursNote}</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <a
                href={`tel:${contactInfo.hotline.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0D11] border border-[#252A36] hover:border-[#4262B8] transition-colors"
              >
                <PhoneCall size={18} className="text-[#7C9CE6] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm text-[#9AA5B8]">
                    {dict.hotlineLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#E8EEF8] whitespace-nowrap">
                    {contactInfo.hotline}
                  </div>
                </div>
              </a>

              <a
                href={contactInfo.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0D11] border border-[#252A36] hover:border-[#10B981]/60 transition-colors"
              >
                <ChatCircleDots size={18} className="text-[#10B981] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm text-[#9AA5B8]">
                    {dict.zaloLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#E8EEF8] whitespace-nowrap">
                    Zalo Direct
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0D11] border border-[#252A36] hover:border-[#4262B8] transition-colors"
              >
                <EnvelopeSimple size={18} className="text-[#7C9CE6] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm text-[#9AA5B8]">
                    {dict.emailLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#E8EEF8] break-all">
                    {contactInfo.email}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
