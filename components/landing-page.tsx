import Image from "next/image";
import Link from "next/link";

const WORK_CARDS = [
  {
    badge: "[01] ECONOMICA · 2024",
    badgeStyle: { backgroundColor: "#4E587F", color: "#F7F7F5" },
    meta: "Published",
    title: "Revealed Preference & Observed Heterogeneity",
    description:
      "Non-parametric methodology turning unobserved taste variation into testable household preference bounds.",
    authors: "w/ L. Cherchye, D. Saelens",
    href: "/academic#paper1",
  },
  {
    badge: "[02] BEHAVIOUR & IT · 2023",
    badgeStyle: { backgroundColor: "#C83F2D", color: "#F7F7F5" },
    meta: "+ Working Paper",
    title: "Scarcity Timers & Autoplay Defaults",
    description:
      "Controlled online experiments testing e-commerce countdown cues and video autoplay self-control.",
    authors: "w/ A. Sergeeva, K. Bongard-Blanchy, V. Koenig",
    href: "/academic#paper2",
  },
  {
    badge: "[03] WORKING PAPERS",
    badgeStyle: { backgroundColor: "#EAD14E", color: "#141414" },
    meta: "2 Field Studies",
    title: "Referral Networks & Social Class Bias",
    description:
      "Lab-in-the-field evidence on peer skill identification, network segregation, and socioeconomic barriers.",
    authors: "w/ J. Díaz, M. Muñoz-Herrera, E. Reuben",
    href: "/academic#paper4",
  },
  {
    badge: "[04] APPLIED BUILDS",
    badgeStyle: { backgroundColor: "var(--color-text)", color: "var(--color-bg)" },
    meta: "Open /projects →",
    metaAccent: true,
    title: "CDEL, LOOP & BeatRec",
    description:
      "Bilingual NGO web platform overhaul, AI course-catalog review tool across 800+ offers, and multi-embedding music recommender.",
    authors: "Web UX · Human-Centered AI · ML",
    href: "/projects",
  },
] as const;

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-10 md:py-16 space-y-14">
        {/* ── Hero Section ── */}
        <section className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
          {/* Portrait */}
          <div className="w-56 sm:w-64 md:w-2/5 max-w-[260px] shrink-0">
            <div className="consul-card p-2 relative">
              <Image
                src="/new_pp.png"
                alt="Reha Tuncer"
                width={400}
                height={400}
                className="w-full h-auto rounded-[2px] block"
                priority
              />
              {/* Graphic print registration accents */}
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 w-3 h-3"
                style={{ backgroundColor: "#C83F2D" }}
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3.5 left-3.5 w-6 h-1"
                style={{ backgroundColor: "#EAD14E" }}
              />
            </div>
            <p className="mt-2.5 font-mono text-[11px] tracking-wider uppercase text-[var(--color-text-muted)]">
              FIG 01. — Esch-sur-Alzette, Luxembourg
            </p>
          </div>

          {/* Bio */}
          <div className="flex-1 min-w-0 space-y-5">
            <div
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 border-[1.5px] rounded-[2px]"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-bg-tertiary)",
                color: "var(--color-text)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--color-accent)" }}
              />
              Behavioral Economics · HCI · Applied AI &amp; Web
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-[var(--color-text)]">
              Studying how digital interfaces steer human choices — and building better ones.
            </h1>

            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              I completed my PhD in Economics at the{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                University of Luxembourg
              </strong>{" "}
              (2021–2025), building custom web and lab-in-the-field experiments across five
              studies on interface nudges, scarcity timers, autoplay defaults, and social referral
              networks, while teaching <em>Introduction to Human-Computer Interaction</em>.
            </p>

            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              I completed the{" "}
              <strong className="font-semibold text-[var(--color-text)]">AI Academy</strong> at
              the{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Digital Learning Hub (DLH)
              </strong>{" "}
              and served there as{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Pedagogical Lead in AI &amp; ML
              </strong>{" "}
              — mentoring adult learners, leading the{" "}
              <strong className="font-semibold text-[var(--color-text)]">LOOP</strong> (
              <em>Learning Offer Optimization Platform</em>) team to clarify over 800 course
              offerings, and leading the bilingual website redesign for{" "}
              <strong className="font-semibold text-[var(--color-text)]">CDEL</strong> (
              <em>Chaîne de l&apos;Espoir Luxembourg</em>).
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="mailto:reha.tuncer@gmail.com"
                className="consul-btn inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white"
                style={{
                  backgroundColor: "var(--color-accent)",
                  boxShadow: "var(--shadow-ink)",
                }}
              >
                Get in touch →
              </a>
              <Link
                href="/projects"
                className="consul-btn inline-flex items-center px-4 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  color: "var(--color-text)",
                }}
              >
                View Projects
              </Link>
              <Link
                href="/CV_RT.pdf"
                className="consul-btn inline-flex items-center px-4 py-2.5 text-sm font-medium"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-text)",
                }}
              >
                Academic CV
              </Link>
            </div>
          </div>
        </section>

        {/* ── Research & Applied Work ── */}
        <section className="pt-8 border-t consul-rule space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
              Research &amp; Applied Work
            </h2>
            <Link
              href="/academic"
              className="font-mono text-xs underline underline-offset-4"
              style={{ color: "var(--color-link)" }}
            >
              All papers →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WORK_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="consul-card consul-card-hover p-5 flex flex-col justify-between gap-4 block"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] mb-3">
                    <span
                      className="px-2 py-0.5 font-semibold tracking-wide rounded-[2px]"
                      style={card.badgeStyle}
                    >
                      {card.badge}
                    </span>
                    <span
                      className="shrink-0"
                      style={{
                        color:
                          "metaAccent" in card && card.metaAccent
                            ? "var(--color-accent)"
                            : "var(--color-text-muted)",
                      }}
                    >
                      {card.meta}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold leading-snug text-[var(--color-text)] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <p className="font-mono text-xs text-[var(--color-text-muted)]">
                  {card.authors}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Writing & Field Notes ── */}
        <section className="pt-8 border-t consul-rule space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
            Writing &amp; Field Notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/blog"
              className="consul-card consul-card-hover p-5 block space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold text-[var(--color-text)]">
                  Blog
                </h3>
                <span className="font-mono text-xs" style={{ color: "var(--color-accent)" }}>
                  Read →
                </span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Essays and practical guides on academic research workflows, web engineering, and
                applied AI.
              </p>
            </Link>
            <Link
              href="/til"
              className="consul-card consul-card-hover p-5 block space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold text-[var(--color-text)]">
                  Today I Learned
                </h3>
                <span className="font-mono text-xs" style={{ color: "var(--color-accent)" }}>
                  Browse →
                </span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Short notes on causal inference in Python, privacy-first local AI tools, web
                automation, and design.
              </p>
            </Link>
          </div>
        </section>

        {/* ── Option A: Quiet Editorial Colophon ── */}
        <section
          aria-label="Research groups, supervision, and co-authors"
          className="border-t border-b consul-rule p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-xs leading-relaxed"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <div className="md:col-span-5 space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-widest font-semibold text-[var(--color-text)]">
              Research Groups &amp; Institutions
            </h2>
            <p className="text-[var(--color-text-secondary)]">
              Work conducted alongside the{" "}
              <a
                href="https://hci.uni.lu/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                HCI Research Group
              </a>
              ,{" "}
              <a
                href="https://www.uni.lu/fdef-en/research-departments/department-of-economics-and-management/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                FDEF (Uni.lu)
              </a>
              ,{" "}
              <a
                href="https://www.liser.lu/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                LISER
              </a>
              , and{" "}
              <a
                href="https://www.dlh.lu/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Digital Learning Hub
              </a>
              .
            </p>
            <p className="pt-1 font-mono text-[11px] text-[var(--color-text-muted)]">
              For collaborations, datasets, or inquiries →{" "}
              <a
                href="mailto:reha.tuncer@gmail.com"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                reha.tuncer@gmail.com
              </a>
            </p>
          </div>

          <div className="md:col-span-7 space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-widest font-semibold text-[var(--color-text)]">
              Supervision &amp; Co-Authors
            </h2>
            <p className="text-[var(--color-text-secondary)]">
              PhD supervised by{" "}
              <a
                href="https://www.uni.lu/fhse-en/people/christine-schiltz/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Christine Schiltz
              </a>
              . Research co-authored with{" "}
              <a
                href="https://www.ereuben.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Ernesto Reuben
              </a>
              ,{" "}
              <a
                href="https://www.kuleuven.be/wieiswie/en/person/u0014699"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Laurens Cherchye
              </a>
              ,{" "}
              <a
                href="https://scholar.google.com/citations?user=OXnTZLAAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Vincent Koenig
              </a>
              ,{" "}
              <a
                href="https://www.researchgate.net/profile/Manuel-Munoz-Herrera"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Manuel Muñoz-Herrera
              </a>
              ,{" "}
              <a
                href="https://www.researchgate.net/profile/Kerstin-Bongard-Blanchy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Kerstin Bongard-Blanchy
              </a>
              ,{" "}
              <a
                href="https://www.researchgate.net/profile/Anastasia-Sergeeva-8"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Anastasia Sergeeva
              </a>
              , and{" "}
              <a
                href="https://scholar.google.com/citations?user=UDl8i-0AAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                Dieter Saelens
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
