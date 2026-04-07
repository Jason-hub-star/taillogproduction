import { LandingABCSolution } from "@/features/landing/LandingABCSolution";
import { LandingBehaviorMap } from "@/features/landing/LandingBehaviorMap";
import { LandingExpertSynergy } from "@/features/landing/LandingExpertSynergy";
import { LandingFAQ } from "@/features/landing/LandingFAQ";
import { LandingFinalCta } from "@/features/landing/LandingFinalCta";
import { LandingFlow } from "@/features/landing/LandingFlow";
import { LandingHero } from "@/features/landing/LandingHero";
import { LandingPricing } from "@/features/landing/LandingPricing";
import { LandingProblem } from "@/features/landing/LandingProblem";
import { LandingSeamless } from "@/features/landing/LandingSeamless";
import { LandingSocialProof } from "@/features/landing/LandingSocialProof";
import { LandingSolution } from "@/features/landing/LandingSolution";
import { LandingTestimonials } from "@/features/landing/LandingTestimonials";
import { LandingValueProps } from "@/features/landing/LandingValueProps";

export default function LandingPage() {
  return (
    <>
      <LandingHero />
      <LandingValueProps />
      <LandingSolution />
      <LandingProblem />
      <LandingABCSolution />
      <LandingSocialProof />
      <LandingBehaviorMap />
      <LandingSeamless />
      <LandingFlow />
      <LandingExpertSynergy />
      <LandingTestimonials />
      <LandingPricing />
      <LandingFAQ />
      <LandingFinalCta />
    </>
  );
}
