import { HeroSection } from "@/components/home/HeroSection";
import { BrochureVsReality } from "@/components/home/BrochureVsReality";
import { SevenQuestionsSection } from "@/components/home/SevenQuestionsSection";
import { WhyItPersistsSection } from "@/components/home/WhyItPersistsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SamplePreviewSection } from "@/components/home/SamplePreviewSection";
import { PrinciplesCtaSection } from "@/components/home/PrinciplesCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrochureVsReality />
      <SevenQuestionsSection />
      <WhyItPersistsSection />
      <HowItWorksSection />
      <SamplePreviewSection />
      <PrinciplesCtaSection />
    </>
  );
}
