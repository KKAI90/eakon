import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/landing/Hero";
import { CampaignPrice } from "@/components/landing/CampaignPrice";
import { PhoneBanner } from "@/components/landing/PhoneBanner";
import { ProblemGrid } from "@/components/landing/ProblemGrid";
import { PricingPlans } from "@/components/landing/PricingPlans";
import { AreaBanner } from "@/components/landing/AreaBanner";
import { WhyChosenUs } from "@/components/landing/WhyChosenUs";
import { BrandLogos } from "@/components/landing/BrandLogos";
import { ComparisonTable } from "@/components/landing/ComparisonTable";
import { ProcessSteps } from "@/components/landing/ProcessSteps";
import { Testimonials } from "@/components/landing/Testimonials";
import { CaseStudies } from "@/components/landing/CaseStudies";
import { FAQSection } from "@/components/landing/FAQSection";
import { ContactCTA } from "@/components/landing/ContactCTA";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <CampaignPrice />
        <PhoneBanner />
        <ProblemGrid />
        <PricingPlans />
        <AreaBanner />
        <WhyChosenUs />
        <BrandLogos />
        <ComparisonTable />
        <ProcessSteps />
        <Testimonials />
        <CaseStudies />
        <FAQSection />
        <ContactCTA />
      </main>
      <SiteFooter />
    </>
  );
}
