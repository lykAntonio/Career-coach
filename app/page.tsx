"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InterviewPrep } from "@/components/InterviewPrep";
import { JobBoardSection } from "@/components/jobs/JobBoardSection";
import { MatchResult } from "@/components/MatchResult";
import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProfileForm } from "@/components/ProfileForm";
import { ProfileResult } from "@/components/ProfileResult";
import { mockProfile, type UserProfile } from "@/lib/mock-data";

export default function Home() {
  const [profile, setProfile] = useState<UserProfile>(mockProfile);
  const [meta, setMeta] = useState<{ raw?: unknown; parseError?: string; source?: string }>({ source: "mock" });

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <JobBoardSection profile={profile} />
      </div>
      <HeroSection />
      <ProfileForm
        onProfile={(nextProfile, nextMeta) => {
          setProfile(nextProfile);
          setMeta(nextMeta ?? {});
          window.setTimeout(() => {
            document.getElementById("profile-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100);
        }}
      />
      <ProfileResult profile={profile} raw={meta.raw} parseError={meta.parseError} source={meta.source} />
      <MatchResult />
      <InterviewPrep />
      <PortfolioSection />
      <Footer />
    </main>
  );
}
