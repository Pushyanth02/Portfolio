"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { ClientEffects } from "@/components/site/client-effects";
import { Header } from "@/components/site/header";
import { PrismBackground } from "@/components/site/prism-background";
import { Marquee } from "@/components/site/marquee";
import { Work } from "@/components/site/work";
import { About } from "@/components/site/about";
import { Connect } from "@/components/site/connect";
import { Footer } from "@/components/site/footer";
import { ModeFold } from "@/components/site/mode-fold";
import { ModeAnnouncer } from "@/components/site/mode-announcer";

import { Beliefs } from "@/components/site/beliefs";
import { Tech } from "@/components/site/tech";
import { Certificates } from "@/components/site/certificates";
import { DevHero } from "@/components/dev/dev-hero";
import { DevLaws } from "@/components/dev/dev-laws";
import { DevAbout } from "@/components/dev/dev-about";
import { DevConnect } from "@/components/dev/dev-connect";

import { usePortfolioStore } from "@/lib/store";

/* Heavy / late-mounting surfaces are code-split: the dialogs load their
   chunks only on first open ("mount-on-first-open" via *EverOpened flags
   in the store), and the wayfinders load after first paint. */
const Rover = dynamic(
  () => import("@/components/site/rover").then((m) => m.Rover),
  {
    ssr: false,
  },
);
const StudentDock = dynamic(
  () => import("@/components/site/student-dock").then((m) => m.StudentDock),
  { ssr: false },
);
const DevDock = dynamic(
  () => import("@/components/dev/dev-dock").then((m) => m.DevDock),
  { ssr: false },
);
const ResumeModal = dynamic(
  () => import("@/components/site/resume-modal").then((m) => m.ResumeModal),
  { ssr: false },
);
const ContactFormDialog = dynamic(
  () =>
    import("@/components/site/contact-form").then((m) => m.ContactFormDialog),
  { ssr: false },
);

const STUDENT_MARQUEE = [
  "a reading room",
  "one looping shot",
  "a broken crown",
  "a map of Delhi",
  "13 elements",
  "a very long story",
];
const STUDENT_MARQUEE_GREEN = [
  "Bangalore",
  "Phagwara",
  "somewhere in a dungeon",
  "back to the reading room",
];
const DEV_MARQUEE = [
  "lemniscate",
  "one-shot",
  "riftbound",
  "jalsetu",
  "archmage",
  "dungeoncore",
];
const DEV_MARQUEE_GREEN = [
  "git status",
  "save game",
  "bookmark chapter",
  "return to start",
];

export default function Home() {
  // Two entirely different websites sharing one URL. The student surface is
  // the default; the dev surface is a dark terminal universe. Switching
  // folds reality through ModeFold — "The Infinity Fold". All cross-cutting
  // state (mode, fold, dialogs) lives in the portfolio store.
  const mode = usePortfolioStore((s) => s.mode);
  const fold = usePortfolioStore((s) => s.fold);
  const hydrate = usePortfolioStore((s) => s.hydrate);
  const resumeOpen = usePortfolioStore((s) => s.resumeOpen);
  const resumeEverOpened = usePortfolioStore((s) => s.resumeEverOpened);
  const closeResume = usePortfolioStore((s) => s.closeResume);
  const contactEverOpened = usePortfolioStore((s) => s.contactEverOpened);

  // Pick up a persisted / hash-addressed mode once on mount (no fold on
  // first paint — the page just boots in the right universe) and bind the
  // shareable #dev / #student hash listener.
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Freeze the page while folding between universes.
  useEffect(() => {
    if (fold.active) {
      document.body.classList.add("folding");
      return () => document.body.classList.remove("folding");
    }
  }, [fold.active]);

  const isDev = mode === "dev";

  return (
    <>
      {/* the Originkit Prism Grid — one fixed field behind everything,
          alive in both universes (palette swaps in place on fold) */}
      <PrismBackground />
      {/* keyed by mode: a mode switch remounts the tree, and the fresh
          ClientEffects instance re-observes the new .reveal and .lm nodes */}
      <ClientEffects key={`fx-${mode}`} />
      <Header />
      <main id="top" key={`main-${mode}`} className={isDev ? "dv-main" : ""}>
        {isDev ? (
          <>
            <DevAbout />
            <DevHero />
          </>
        ) : (
          <About />
        )}
        <Marquee
          variant={isDev ? "green" : undefined}
          items={isDev ? DEV_MARQUEE : STUDENT_MARQUEE}
        />
        <Work dev={isDev} />
        <Tech dev={isDev} />
        {isDev ? <DevLaws /> : <Beliefs />}
        <Certificates dev={isDev} />
        {isDev ? <DevConnect /> : <Connect />}
      </main>
      <Marquee
        variant="green"
        items={isDev ? DEV_MARQUEE_GREEN : STUDENT_MARQUEE_GREEN}
      />
      <Footer />
      <Rover key={mode} />
      {isDev ? <DevDock /> : <StudentDock />}
      {resumeEverOpened && (
        <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
      )}
      {contactEverOpened && <ContactFormDialog />}
      <ModeFold fold={fold} />
      <ModeAnnouncer />
    </>
  );
}
