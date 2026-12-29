"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface LoopSlide {
  tag: string;
  label: string;
  accent: string;
  kicker: string;
  title: string;
  body: string;
  caption: string;
  items?: { label: string; detail: string; color: string }[];
  diagram?: boolean;
  /** Optional exported slide image path (e.g. "/projects/loop-slide-01.webp") */
  image?: string;
  imageAlt?: string;
}

const LOOP_SLIDES: LoopSlide[] = [
  {
    tag: "SLIDE 01",
    label: "800+ Course Catalog",
    accent: "#C83F2D",
    kicker: "01 // 800+ COURSE CATALOG CHALLENGE",
    title: "Helping non-technical training staff review and sharpen 800+ offers.",
    body: "As DLH's course catalog scaled past 800 entries, inconsistent wording, missing prerequisites, and bilingual drift made manual QA slow for training managers.",
    caption: "01 / 04 — Scoping the catalog quality problem with DLH training managers.",
    items: [
      { label: "800+", detail: "Course offers in scope", color: "#EAD14E" },
      { label: "FR / EN", detail: "Bilingual clarity", color: "#C83F2D" },
      { label: "3-Person", detail: "Cross-functional team", color: "#899BB5" },
    ],
  },
  {
    tag: "SLIDE 02",
    label: "Managers ↔ IT Bridge",
    accent: "#75869E",
    kicker: "02 // BRIDGING TRAINING MANAGERS & IT",
    title: "Turning interviews into formal review rules engineers could ship.",
    body: "Ran structured interviews with non-technical training managers, translating implicit quality judgment into explicit rubrics, edge cases, and testable specs shared with DLH's IT team.",
    caption: "02 / 04 — Human-centered requirements bridging domain experts and engineering.",
    diagram: true,
  },
  {
    tag: "SLIDE 03",
    label: "Review Pipeline",
    accent: "#EAD14E",
    kicker: "03 // HUMAN-IN-THE-LOOP AI REVIEW PIPELINE",
    title: "AI flags clarity gaps and drafts edits — staff keep the final call.",
    body: "Instead of automating catalog publication blindly, the platform surfaces concrete suggestions side-by-side so training managers verify, tweak, or reject every proposed change.",
    caption: "03 / 04 — Keeping accountability and editorial control with human reviewers.",
    items: [
      { label: "01. Audit", detail: "Structured rubric checks", color: "#899BB5" },
      { label: "02. Suggest", detail: "Targeted draft edits", color: "#C83F2D" },
      { label: "03. Verify", detail: "Human sign-off required", color: "#EAD14E" },
    ],
  },
  {
    tag: "SLIDE 04",
    label: "FR/EN Assistant Audit",
    accent: "#C83F2D",
    kicker: "04 // BILINGUAL FR/EN AI ASSISTANT AUDIT",
    title: "Evaluating reliability, missing knowledge, usability, and data safety.",
    body: "Systematically tested the bilingual (FR/EN) course assistant to catch knowledge gaps, friction in learner phrasing, and confidentiality issues before wider rollout.",
    caption: "04 / 04 — Accessibility, reliability, and safety evaluation across FR and EN.",
    items: [
      { label: "Clarity", detail: "Plain-language outputs", color: "#EAD14E" },
      { label: "Coverage", detail: "Missing knowledge flags", color: "#899BB5" },
      { label: "Safety", detail: "Privacy & data checks", color: "#C83F2D" },
    ],
  },
];

export default function ProjectsClient() {
  const [split, setSplit] = useState(50);
  const [slideIdx, setSlideIdx] = useState(0);

  const prevSlide = useCallback(() => {
    setSlideIdx((i) => (i - 1 + LOOP_SLIDES.length) % LOOP_SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setSlideIdx((i) => (i + 1) % LOOP_SLIDES.length);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prevSlide, nextSlide]);

  const activeSlide = LOOP_SLIDES[slideIdx];

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-14">
        {/* Page Header */}
        <header className="space-y-2 border-b consul-rule pb-6">
          <div
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--color-accent)" }}
          >
            Selected Builds
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-text)]">
            Projects
          </h1>
          <p className="text-sm md:text-base text-[var(--color-text-secondary)] max-w-2xl">
            Digital transformations, human-centered AI tools, and applied ML prototypes — built at
            the intersection of behavioral economics and web engineering.
          </p>
        </header>

        {/* ── PROJECT 01: CDEL BEFORE / AFTER SLIDER ── */}
        <section id="cdel" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span
                className="inline-block font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 font-semibold rounded-[2px]"
                style={{ backgroundColor: "#C83F2D", color: "#F7F7F5" }}
              >
                Project 01 · NGO Web Transformation · Jun 2026 – Present
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                Chaîne de l&apos;Espoir Luxembourg (CDEL)
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] max-w-xl">
                Drag the divider to compare the live legacy Wix landing page against the redesigned
                bilingual (FR/EN) experience.
              </p>
            </div>

            {/* Preset Controls */}
            <div className="flex items-center gap-1.5 font-mono text-xs">
              {[
                { label: "Legacy (0%)", val: 0 },
                { label: "Split (50%)", val: 50 },
                { label: "Redesigned (100%)", val: 100 },
              ].map((preset) => {
                const active = split === preset.val;
                return (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setSplit(preset.val)}
                    className="consul-btn px-2.5 py-1 cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--color-text)"
                        : "var(--color-bg-secondary)",
                      color: active ? "var(--color-bg)" : "var(--color-text)",
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Before/After Comparison */}
          <div
            className="relative aspect-[16/10] w-full overflow-hidden select-none touch-pan-y rounded-[2px]"
            style={{
              border: "1.5px solid var(--color-border)",
              boxShadow: "var(--shadow-ink)",
              backgroundColor: "#0E0E11",
            }}
          >
            {/* AFTER (Base layer — right side) */}
            <div className="absolute inset-0">
              <Image
                src="/projects/cdel-after.webp"
                alt="Redesigned Chaîne de l'Espoir Luxembourg bilingual landing page"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover object-top"
                priority
              />
              <span
                className="absolute bottom-3 right-3 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider rounded-[2px] border border-white/20"
                style={{ backgroundColor: "rgba(14, 14, 17, 0.88)", color: "#F2F2F0" }}
              >
                AFTER · REDESIGNED (FR/EN)
              </span>
            </div>

            {/* BEFORE (Clipped top layer — left side) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <Image
                src="/projects/cdel-before.webp"
                alt="Legacy Chaîne de l'Espoir Luxembourg Wix landing page"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover object-top"
                priority
              />
              <span
                className="absolute bottom-3 left-3 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider rounded-[2px] border border-white/20"
                style={{ backgroundColor: "rgba(200, 63, 45, 0.92)", color: "#F7F7F5" }}
              >
                BEFORE · LEGACY WIX
              </span>
            </div>

            {/* Cinnabar Divider Line + Handle */}
            <div
              className="absolute top-0 bottom-0 w-[3px] z-20 pointer-events-none -translate-x-1/2"
              style={{ left: `${split}%`, backgroundColor: "#C83F2D" }}
            >
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-lg"
                style={{
                  backgroundColor: "#C83F2D",
                  border: "2.5px solid #0E0E11",
                }}
              >
                ↔
              </div>
            </div>

            {/* Accessible native range overlay */}
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare legacy and redesigned CDEL landing pages"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              Communications and web engineering overhaul for Luxembourg&apos;s pediatric surgical
              humanitarian NGO — replacing a cluttered legacy Wix site with an accessible bilingual
              (FR/EN) platform, a custom <code>/admin</code> news and mission publishing workflow,
              clearer donation and host-family journeys, and strict beneficiary privacy.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-mono">
              <a
                href="https://website-cde-lux.vercel.app/fr"
                target="_blank"
                rel="noopener noreferrer"
                className="consul-btn px-3.5 py-1.5 font-semibold text-white"
                style={{ backgroundColor: "#C83F2D", boxShadow: "var(--shadow-ink)" }}
              >
                Redesigned Preview ↗
              </a>
              <a
                href="https://www.chaine-espoir-luxembourg.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="consul-btn px-3.5 py-1.5 font-medium"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  color: "var(--color-text)",
                }}
              >
                Current Legacy Site ↗
              </a>
            </div>
          </div>
        </section>

        {/* ── PROJECT 02: LOOP RECAP + 16:9 PROJECTOR DECK ── */}
        <section id="loop" className="space-y-5 pt-10 border-t consul-rule">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <span
                className="inline-block font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 font-semibold rounded-[2px]"
                style={{ backgroundColor: "#4E587F", color: "#F7F7F5" }}
              >
                Project 02 · Digital Learning Hub · 2026
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                LOOP — Learning Offer Optimization Platform
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={prevSlide}
                className="consul-btn px-3 py-1.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  color: "var(--color-text)",
                }}
              >
                ← Prev
              </button>
              <span className="px-2 tabular-nums text-[var(--color-text)]">
                {String(slideIdx + 1).padStart(2, "0")} / {String(LOOP_SLIDES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                className="consul-btn px-3 py-1.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  color: "var(--color-text)",
                }}
              >
                Next →
              </button>
            </div>
          </div>

          {/* Factual 3-Column Recap Strip */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 sm:p-5 border-[1.5px] rounded-[2px]"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-bg-tertiary)",
            }}
          >
            <div className="space-y-1 text-xs leading-relaxed">
              <div
                className="font-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--color-accent)" }}
              >
                Role &amp; Team
              </div>
              <p className="text-[var(--color-text-secondary)]">
                Led a 3-person team as Pedagogical Lead in AI &amp; ML at DLH, bridging
                non-technical training managers and IT.
              </p>
            </div>
            <div className="space-y-1 text-xs leading-relaxed">
              <div
                className="font-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--color-primary)" }}
              >
                Problem &amp; Scale
              </div>
              <p className="text-[var(--color-text-secondary)]">
                Formalized interview findings into structured review guidelines to clarify and
                improve <strong className="text-[var(--color-text)]">800+ course offerings</strong>.
              </p>
            </div>
            <div className="space-y-1 text-xs leading-relaxed">
              <div className="font-mono uppercase tracking-wider font-semibold text-[var(--color-text)]">
                Human-in-the-Loop AI
              </div>
              <p className="text-[var(--color-text-secondary)]">
                Designed an AI-assisted review workflow with human sign-off, and audited a
                bilingual (FR/EN) course assistant for clarity, missing knowledge, and data safety.
              </p>
            </div>
          </div>

          {/* 16:9 Projector Deck Stage */}
          <div
            className="rounded-[2px] overflow-hidden"
            style={{
              border: "1.5px solid var(--color-border)",
              boxShadow: "var(--shadow-ink)",
            }}
          >
            <div
              className="projector-stage-bg relative aspect-[16/9] p-6 sm:p-10 flex flex-col justify-between"
              style={{ backgroundColor: "#12141E", color: "#F5F5F3" }}
            >
              {activeSlide.image ? (
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt || activeSlide.title}
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-contain"
                />
              ) : (
                <>
                  <div className="flex items-center justify-between font-mono text-[11px] opacity-80">
                    <span>LOOP // PROJECT OVERVIEW</span>
                    <span className="px-2 py-0.5 border border-white/30">
                      {activeSlide.tag}
                    </span>
                  </div>

                  <div className="my-auto py-3 max-w-2xl space-y-3">
                    <div
                      className="inline-block font-mono text-[11px] px-2 py-0.5 font-semibold"
                      style={{
                        backgroundColor: activeSlide.accent,
                        color: activeSlide.accent === "#EAD14E" ? "#12141E" : "#F7F7F5",
                      }}
                    >
                      {activeSlide.kicker}
                    </div>
                    <h3 className="font-serif text-xl sm:text-3xl font-semibold leading-tight text-white">
                      {activeSlide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      {activeSlide.body}
                    </p>

                    {activeSlide.diagram && (
                      <svg
                        viewBox="0 0 560 110"
                        className="w-full h-auto pt-1"
                        role="img"
                        aria-label="Workflow from training manager interviews through formalized review rules to IT implementation and human sign-off"
                      >
                        <rect
                          x="4"
                          y="18"
                          width="150"
                          height="68"
                          fill="#1E2438"
                          stroke="#899BB5"
                          strokeWidth="2"
                        />
                        <text
                          x="79"
                          y="47"
                          fill="#F5F5F3"
                          fontSize="12"
                          fontFamily="ui-monospace, monospace"
                          textAnchor="middle"
                        >
                          INTERVIEWS
                        </text>
                        <text
                          x="79"
                          y="67"
                          fill="#A3B0C7"
                          fontSize="11"
                          fontFamily="system-ui, sans-serif"
                          textAnchor="middle"
                        >
                          Training managers
                        </text>
                        <line x1="154" y1="52" x2="198" y2="52" stroke="#C83F2D" strokeWidth="3" />
                        <polygon points="204,52 194,46 194,58" fill="#C83F2D" />
                        <rect
                          x="205"
                          y="18"
                          width="150"
                          height="68"
                          fill="#2A1B1C"
                          stroke="#C83F2D"
                          strokeWidth="2"
                        />
                        <text
                          x="280"
                          y="47"
                          fill="#F5F5F3"
                          fontSize="12"
                          fontFamily="ui-monospace, monospace"
                          textAnchor="middle"
                        >
                          GUIDELINES
                        </text>
                        <text
                          x="280"
                          y="67"
                          fill="#F2CAC2"
                          fontSize="11"
                          fontFamily="system-ui, sans-serif"
                          textAnchor="middle"
                        >
                          Rules &amp; review specs
                        </text>
                        <line x1="355" y1="52" x2="399" y2="52" stroke="#EAD14E" strokeWidth="3" />
                        <polygon points="405,52 395,46 395,58" fill="#EAD14E" />
                        <rect
                          x="406"
                          y="18"
                          width="150"
                          height="68"
                          fill="#1E2438"
                          stroke="#EAD14E"
                          strokeWidth="2"
                        />
                        <text
                          x="481"
                          y="47"
                          fill="#EAD14E"
                          fontSize="12"
                          fontFamily="ui-monospace, monospace"
                          textAnchor="middle"
                        >
                          IT + STAFF QA
                        </text>
                        <text
                          x="481"
                          y="67"
                          fill="#E6E1BA"
                          fontSize="11"
                          fontFamily="system-ui, sans-serif"
                          textAnchor="middle"
                        >
                          Verified catalog edits
                        </text>
                      </svg>
                    )}

                    {activeSlide.items && (
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        {activeSlide.items.map((item) => (
                          <div key={item.label} className="border border-white/25 bg-white/5 p-2.5">
                            <div
                              className="font-serif text-base sm:text-xl font-bold"
                              style={{ color: item.color }}
                            >
                              {item.label}
                            </div>
                            <div className="text-[11px] sm:text-xs text-white/75 mt-0.5">
                              {item.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
                    <span>Reha Tuncer · Digital Learning Hub</span>
                    <span className="hidden sm:inline">Use ← / → keys or thumbnails below</span>
                  </div>
                </>
              )}
            </div>

            <div
              className="px-4 py-3 border-t text-xs flex flex-wrap items-center justify-between gap-2"
              style={{
                backgroundColor: "var(--color-bg-secondary)",
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
              }}
            >
              <span>{activeSlide.caption}</span>
              <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                Summary cards · drop exported deck PNGs into <code>public/projects/</code> anytime
              </span>
            </div>
          </div>

          {/* Clickable Filmstrip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {LOOP_SLIDES.map((s, i) => {
              const active = i === slideIdx;
              return (
                <button
                  key={s.tag}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  className="text-left p-2.5 rounded-[2px] cursor-pointer transition-colors"
                  style={{
                    border: active
                      ? "2px solid var(--color-accent)"
                      : "1px solid var(--color-rule)",
                    backgroundColor: active
                      ? "var(--color-bg-secondary)"
                      : "var(--color-bg-tertiary)",
                  }}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                    <span style={{ color: s.accent === "#EAD14E" ? "#B39914" : s.accent, fontWeight: 700 }}>
                      {s.tag}
                    </span>
                    {active && <span style={{ color: "var(--color-accent)" }}>●</span>}
                  </div>
                  <div className="text-xs font-medium truncate text-[var(--color-text)]">
                    {s.label}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ── PROJECT 03: BEATREC ── */}
        <section id="beatrec" className="space-y-4 pt-10 border-t consul-rule">
          <span
            className="inline-block font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 font-semibold rounded-[2px]"
            style={{ backgroundColor: "#EAD14E", color: "#141414" }}
          >
            Project 03 · DLH AI Academy · Applied ML
          </span>

          <div className="consul-card p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
                  BeatRec — Multi-Embedding Music Recommender
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  Compares 9 Sentence-Transformer embedding models (MiniLM, MPNet, BAAI, ColBERT)
                  with real-time like/dislike track replacement, mood/mainstream/diversity sliders,
                  and an analytics dashboard measuring accuracy, diversity, and serendipity.
                </p>
              </div>
              <span
                className="font-mono text-[11px] px-2.5 py-1 border-[1.5px] rounded-[2px] shrink-0"
                style={{
                  borderColor: "var(--color-accent)",
                  color: "var(--color-accent)",
                  backgroundColor: "var(--color-bg-tertiary)",
                }}
              >
                Revival Roadmap (rehapi)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { label: "Models", value: "9", sub: "Embedding spaces" },
                { label: "Runtime RAM", value: "~150 MB", sub: "2-model LRU cache" },
                { label: "Stack", value: "Flask + ML", sub: "Docker · NumPy" },
                { label: "Next Host", value: "rehapi", sub: "Precomputed vectors" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 border consul-rule rounded-[2px]"
                  style={{ backgroundColor: "var(--color-bg-tertiary)" }}
                >
                  <div className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    {stat.label}
                  </div>
                  <div className="font-serif text-lg font-semibold text-[var(--color-text)] mt-0.5">
                    {stat.value}
                  </div>
                  <div className="text-[var(--color-text-secondary)]">{stat.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono pt-1">
              <a
                href="https://github.com/reha96/DLH-AI-Academy/tree/main/Course%203%20-%20BY/app_v2"
                target="_blank"
                rel="noopener noreferrer"
                className="consul-btn px-3.5 py-1.5 font-semibold"
                style={{
                  backgroundColor: "var(--color-text)",
                  color: "var(--color-bg)",
                }}
              >
                Source on GitHub ↗
              </a>
              <a
                href="https://github.com/reha96/DLH-AI-Academy/issues/2"
                target="_blank"
                rel="noopener noreferrer"
                className="consul-btn px-3.5 py-1.5 font-medium"
                style={{
                  backgroundColor: "var(--color-bg-tertiary)",
                  color: "var(--color-text)",
                }}
              >
                Revival Issue (#2) ↗
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
