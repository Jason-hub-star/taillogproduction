import { AppShell } from "@/components/shared";
import { LandingHero } from "@/features/landing/LandingHero";
import { LandingValueProps } from "@/features/landing/LandingValueProps";
import { LandingPrivacy } from "@/features/landing/LandingPrivacy";

export default function LandingPage() {
  return (
    <AppShell>
      <LandingHero />
      <LandingValueProps />
      <LandingPrivacy />
    </AppShell>
  );
}
