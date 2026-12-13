import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import HeroSection from "@/components/Hero_Section/HeroSection";
import ServicesSection from "@/components/Services/ServicesSection";
import TrustTicker from "@/components/TrustTicker/TrustTicker";
import BeforeAfterSlider from "@/components/BeforeAfterSlider/BeforeAfterSlider";
import PricingSection from "@/components/Pricing/PricingSection";
import WhySection from "@/components/Why/WhySection";
import ProcessSection from "@/components/Process/ProcessSection";
import ReviewsSection from "@/components/Reviews/ReviewsSection";
import AreaSection from "@/components/Area/AreaSection";
import FAQSection from "@/components/FAQ/FAQSection";
import BlogSection from "@/components/Blog/BlogSection";
import FinalCTASection from "@/components/FinalCTA/FinalCTASection";
import BookingFormSection from "@/components/BookingForm/BookingFormSection";

export const metadata: Metadata = {
  title: "Onyx Detailing | Mobile Car Detailing Studio",
  description:
    "Onyx brings the full mobile detailing studio to your home or office in Phoenix, AZ. Water, power, and shade included.",
};

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await import(`../../../messages/${locale}.json`)).default;
  const homeClientMessages = {
    pricing: messages.pricing,
    testimonials: messages.testimonials,
    faq: messages.faq,
    booking: messages.booking,
  };

  return (
    <main className="bg-onyx-bg">
      <HeroSection />
      <TrustTicker />
      <ServicesSection />
      <BeforeAfterSlider />
      <NextIntlClientProvider locale={locale} messages={homeClientMessages}>
        <PricingSection />
        <WhySection />
        <ProcessSection />
        <ReviewsSection />
        <AreaSection />
        <FAQSection />
        <BlogSection />
        <FinalCTASection />
        <BookingFormSection />
      </NextIntlClientProvider>
    </main>
  );
}
