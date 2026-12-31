"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface LoopSlide {
  src: string;
  alt: string;
  label: string;
}

const LOOP_SLIDES: LoopSlide[] = [
  { src: "/projects/loop/slide-01.webp", alt: "LOOP title slide: Learning Offer Optimization Platform", label: "Title" },
  { src: "/projects/loop/slide-02.webp", alt: "Team Members and Individual Contributions", label: "Team & Roles" },
  { src: "/projects/loop/slide-03.webp", alt: "Project Overview and Scope", label: "Overview & Scope" },
  { src: "/projects/loop/slide-04.webp", alt: "Problem Statement and Objectives", label: "Problem & Objectives" },
  { src: "/projects/loop/slide-05.webp", alt: "Proposed Solution and Key Features", label: "Solution & Features" },
  { src: "/projects/loop/slide-06.webp", alt: "Requirements and Analysis", label: "Requirements" },
  { src: "/projects/loop/slide-07.webp", alt: "System Design and Architecture", label: "Architecture" },
  { src: "/projects/loop/slide-08.webp", alt: "Technology Stack", label: "Tech Stack" },
  { src: "/projects/loop/slide-09.webp", alt: "Implementation: Six Weekly Cycles", label: "Six Weekly Cycles" },
  { src: "/projects/loop/slide-10.webp", alt: "Implementation: How We Worked", label: "How We Worked" },
  { src: "/projects/loop/slide-11.webp", alt: "Testing across local, GitHub, and live environments", label: "Testing" },
  { src: "/projects/loop/slide-12.webp", alt: "Live Demo walkthrough", label: "Live Demo" },
  { src: "/projects/loop/slide-13.webp", alt: "Results across 843 courses and 6 LLMs", label: "Results" },
  { src: "/projects/loop/slide-14.webp", alt: "Conclusion and Future Work", label: "Conclusion" },
  { src: "/projects/loop/slide-15.webp", alt: "Closing slide: AI Academy first cohort", label: "Closing" },
];
const LOOP_DECK_PDF = "/projects/loop/loop-presentation.pdf";

export default function ProjectsClient() {
  const [split, setSplit] = useState(50);
  const [slideIdx, setSlideIdx] = useState(0);

  const hasLoopSlides = LOOP_SLIDES.length > 0;

  const prevSlide = useCallback(() => {
    if (!hasLoopSlides) return;
    setSlideIdx((i) => (i - 1 + LOOP_SLIDES.length) % LOOP_SLIDES.length);
  }, [hasLoopSlides]);

  const nextSlide = useCallback(() => {
    if (!hasLoopSlides) return;
    setSlideIdx((i) => (i + 1) % LOOP_SLIDES.length);
  }, [hasLoopSlides]);

  useEffect(() => {
    if (!hasLoopSlides) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasLoopSlides, prevSlide, nextSlide]);

  const activeSlide = hasLoopSlides ? LOOP_SLIDES[slideIdx] : null;

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-14">
        {/* Page Header */}
        <header className="space-y-2 border-b consul-rule pb-6">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[var(--color-text)]">
            Projects
          </h1>
          <p className="text-sm md:text-base text-[var(--color-text-secondary)] max-w-2xl">
            Web applications, AI prototypes, and machine learning projects built at the Digital
            Learning Hub and for NGOs in Luxembourg.
          </p>
        </header>

        {/* ── CDEL BEFORE / AFTER SLIDER ── */}
        <section id="cdel" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                Chaîne de l&apos;Espoir Luxembourg (CDEL)
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] max-w-xl">
                Drag the divider to compare the legacy Wix landing page with the redesigned
                bilingual (FR/EN) site.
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
            {/* AFTER (Base layer, right side) */}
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
                AFTER: REDESIGNED (FR/EN)
              </span>
            </div>

            {/* BEFORE (Clipped top layer, left side) */}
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
                BEFORE: LEGACY WIX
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
              Volunteer website redesign for Chaîne de l&apos;Espoir Luxembourg, a pediatric
              surgical NGO. Replaces the legacy Wix site with a bilingual (FR/EN) web application,
              an <code>/admin</code> dashboard for publishing news and missions, clearer donation
              and host-family pages, and automated tests.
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

        {/* ── LOOP ── */}
        <section id="loop" className="space-y-5 pt-10 border-t consul-rule">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-text)]">
                LOOP: Learning Offer Optimization Platform
              </h2>
            </div>

            {hasLoopSlides && (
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
                  {String(slideIdx + 1).padStart(2, "0")} /{" "}
                  {String(LOOP_SLIDES.length).padStart(2, "0")}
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
                {LOOP_DECK_PDF && (
                  <a
                    href={LOOP_DECK_PDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="consul-btn px-3 py-1.5 font-semibold"
                    style={{
                      backgroundColor: "var(--color-text)",
                      color: "var(--color-bg)",
                    }}
                  >
                    Open PDF ↗
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Factual 3-Column Summary Strip */}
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
                Project lead and lead developer for a 3-person team under advisor Nicolas Guelfi at
                DLH (Oct–Dec 2026), working between training managers and IT.
              </p>
            </div>
            <div className="space-y-1 text-xs leading-relaxed">
              <div
                className="font-mono uppercase tracking-wider font-semibold"
                style={{ color: "var(--color-primary)" }}
              >
                Scope
              </div>
              <p className="text-[var(--color-text-secondary)]">
                Interviewed DLH training managers and turned their writing standards into 39
                quality criteria covering{" "}
                <strong className="text-[var(--color-text)]">843 courses in scope</strong>.
              </p>
            </div>
            <div className="space-y-1 text-xs leading-relaxed">
              <div className="font-mono uppercase tracking-wider font-semibold text-[var(--color-text)]">
                Workflow
              </div>
              <p className="text-[var(--color-text-secondary)]">
                Automated anonymized Odoo CSV imports into PostgreSQL with deterministic rules and
                LLMs so staff can review and verify suggested course rewrites.
              </p>
            </div>
          </div>

          {/* Real LOOP Presentation Deck Viewer */}
          {activeSlide && (
            <>
              <div
                className="rounded-[2px] overflow-hidden"
                style={{
                  border: "1.5px solid var(--color-border)",
                  boxShadow: "var(--shadow-ink)",
                }}
              >
                <div
                  className="relative aspect-[16/9] w-full"
                  style={{ backgroundColor: "#FFFFFF" }}
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="object-contain"
                  />
                </div>
                <div
                  className="px-4 py-3 border-t text-xs flex flex-wrap items-center justify-between gap-2"
                  style={{
                    backgroundColor: "var(--color-bg-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text)",
                  }}
                >
                  <span>
                    {String(slideIdx + 1).padStart(2, "0")} / {String(LOOP_SLIDES.length).padStart(2, "0")}:{" "}
                    {activeSlide.label}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    Use ← / → keys or thumbnails below
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {LOOP_SLIDES.map((s, i) => {
                  const active = i === slideIdx;
                  return (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      className="text-left p-1.5 rounded-[2px] cursor-pointer transition-colors"
                      style={{
                        border: active
                          ? "2px solid var(--color-accent)"
                          : "1px solid var(--color-rule)",
                        backgroundColor: active
                          ? "var(--color-bg-secondary)"
                          : "var(--color-bg-tertiary)",
                      }}
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1px] mb-1 bg-white">
                        <Image
                          src={s.src}
                          alt={s.alt}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                      <div className="font-mono text-[10px] truncate text-[var(--color-text-muted)]">
                        {String(i + 1).padStart(2, "0")}. {s.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </section>

        {/* ── BEATREC ── */}
        <section id="beatrec" className="space-y-4 pt-10 border-t consul-rule">
          <div className="consul-card p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
                  BeatRec: Multi-Embedding Music Recommender
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  Course project from the DLH AI Academy comparing 9 Sentence-Transformer embedding
                  models (MiniLM, MPNet, BAAI, ColBERT) for music recommendations, with real-time
                  like/dislike track replacement, mood/mainstream/diversity sliders, and an
                  analytics dashboard measuring accuracy, diversity, and serendipity.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { label: "Models", value: "9", sub: "Embedding spaces" },
                { label: "Runtime RAM", value: "~150 MB", sub: "2-model LRU cache" },
                { label: "Stack", value: "Flask + ML", sub: "Docker, NumPy" },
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
