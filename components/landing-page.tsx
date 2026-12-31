import Image from "next/image";
import Link from "next/link";

const WORK_CARDS = [
  {
    venue: "Economica, 2024",
    meta: "Published",
    title: "Revealed Preference & Observed Heterogeneity",
    description:
      "Non-parametric method for testing household preference bounds under observed heterogeneity.",
    authors: "L. Cherchye, D. Saelens, R. Tuncer",
    href: "/academic#paper1",
  },
  {
    venue: "Behaviour & IT, 2023",
    meta: "+ Working Paper",
    title: "Scarcity Timers & Autoplay Defaults",
    description:
      "Online experiments measuring how countdown timers and video autoplay affect user behavior and experience.",
    authors: "w/ A. Sergeeva, K. Bongard-Blanchy, V. Koenig",
    href: "/academic#paper2",
  },
  {
    venue: "Working Papers",
    meta: "2 Field Studies",
    title: "Referral Networks & Social Class Bias",
    description:
      "Lab-in-the-field experiments on peer skill identification, network segregation, and socioeconomic barriers.",
    authors: "w/ J. Díaz, M. Muñoz-Herrera, E. Reuben",
    href: "/academic#paper4",
  },
  {
    venue: "Projects",
    meta: "Open /projects →",
    metaAccent: true,
    title: "CDEL, LOOP & BeatRec",
    description:
      "Bilingual NGO website redesign, AI course-catalog review tool for DLH, and a multi-embedding music recommender.",
    authors: "Web, AI, Machine Learning",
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
          </div>

          {/* Bio */}
          <div className="flex-1 min-w-0 space-y-5">
            <h1 className="font-serif text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-[var(--color-text)]">
              Applied economist working on data, AI, and web tools.
            </h1>

            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              I completed my PhD in Economics at the{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                University of Luxembourg
              </strong>{" "}
              (2021–2025), working across Economics and the Human-Computer Interaction research
              group. Across 5 research projects, 2 of them published, I worked with web,
              administrative, and survey data, ran A/B and user tests, and taught{" "}
              <em>Introduction to Human-Computer Interaction</em>.
            </p>

            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              After completing the first cohort of the{" "}
              <strong className="font-semibold text-[var(--color-text)]">AI Academy</strong> at
              the{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Digital Learning Hub (DLH)
              </strong>
              , I worked there as{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Pedagogical Lead in AI &amp; ML
              </strong>
              , updating curricula, running workshops, and mentoring learners. I also led a
              3-developer team on{" "}
              <strong className="font-semibold text-[var(--color-text)]">LOOP</strong> (
              <em>Learning Offer Optimization Platform</em>), an AI tool that helps DLH staff review
              and improve over 800 course offers. Outside work, I volunteer with{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Chaîne de l&apos;Espoir Luxembourg (CDEL)
              </strong>
              , redesigning their bilingual website.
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
              <a
                href="/CV_RT.pdf"
                className="consul-btn inline-flex items-center px-4 py-2.5 text-sm font-medium"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-text)",
                }}
              >
                Academic CV
              </a>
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
                  <div className="flex items-center justify-between gap-2 font-mono text-xs mb-3">
                    <span className="font-medium text-[var(--color-text-muted)]">
                      {card.venue}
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

        {/* ── Writing & Notes ── */}
        <section className="pt-8 border-t consul-rule space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-text)]">
            Writing &amp; Notes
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
                Notes and guides on research workflows, web development, and applied AI.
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
                Short notes on Python, data analysis, local AI tools, and web development.
              </p>
            </Link>
          </div>
        </section>

        {/* ── Quiet Editorial Colophon ── */}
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
              Work conducted with the{" "}
              <a
                href="https://hci.uni.lu/reha-tuncer/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                University of Luxembourg
              </a>{" "}
              (
              <a
                href="https://hci.uni.lu/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                HCI Research Group
              </a>{" "}
              and{" "}
              <a
                href="https://www.uni.lu/fdef-en/research-departments/department-of-economics-and-management/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                FDEF
              </a>
              ),{" "}
              <a
                href="https://www.liser.lu/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-link)" }}
              >
                LISER
              </a>
              , and the{" "}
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
