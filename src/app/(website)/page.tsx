"use client";

import { useState } from "react";
import { InterestOption } from "@/config/site";
import { Preloader } from "@/components/animations/Preloader";
import { ScrollEffects } from "@/components/animations/ScrollEffects";
import { ParticleSwarmManager } from "@/components/animations/ParticleSwarmManager";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { BeyondSection } from "@/components/sections/BeyondSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { StartingPointSection } from "@/components/sections/StartingPointSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CapabilitiesDirectorySection } from "@/components/sections/CapabilitiesDirectorySection";
export default function HomePage() {
  const [selectedInterest, setSelectedInterest] = useState<InterestOption>(
    "Find the right first step"
  );

  return (
    <>
      <Preloader />
      <ScrollEffects />
      <ParticleSwarmManager />
      <main id="main">
        <HeroSection />
        <ProblemsSection />
        <ApproachSection />
        <BeyondSection />
        <MetricsSection />
        <WorkflowSection />
        <MarqueeSection />
        <StartingPointSection onSelectInterest={setSelectedInterest} />
        <CapabilitiesDirectorySection />
        <ContactSection
          interest={selectedInterest}
          onInterestChange={setSelectedInterest}
        />
      </main>
    </>
  );
}