import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ImagingLabSection } from "@/components/ImagingLabSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { SensorsSection } from "@/components/SensorsSection";
import { IntegrationSection } from "@/components/IntegrationSection";
import { FaqSection } from "@/components/FaqSection";
import { ConsultationSection } from "@/components/ConsultationSection";
import { Footer } from "@/components/Footer";

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const contactInfo = {
    hotline: process.env.NEXT_PUBLIC_HOTLINE || "+84 28 3890 4218",
    zaloUrl: process.env.NEXT_PUBLIC_ZALO_URL || "https://zalo.me/0901234567",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@raynix.vn",
  };

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main className="flex-1 overflow-x-clip">
        <HeroSection dict={dict} />
        <ImagingLabSection dict={dict.imagingLab} />
        <WorkflowSection dict={dict.workflow} />
        <SensorsSection dict={dict.sensors} />
        <IntegrationSection dict={dict.integration} />
        <FaqSection dict={dict.faq} />
        <ConsultationSection
          locale={locale}
          dict={dict.consultation}
          contactInfo={contactInfo}
        />
      </main>
      <Footer
        locale={locale}
        dict={dict}
        contactInfo={{
          hotline: contactInfo.hotline,
          email: contactInfo.email,
        }}
      />
    </>
  );
}
