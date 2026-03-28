import type { Metadata } from "next";
import Link from "next/link";
import Divider from "@/components/blueprint/Divider";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential architecture, renovation & expansion, and planning & consultation services across California. From initial concept to final construction.",
  openGraph: {
    title: "Services | Navarrete Studio",
    description: "Residential architecture, renovation & expansion, and planning & consultation services across California.",
  },
};

/* ─────────────────────────────────────────────
   Service Data
   ───────────────────────────────────────────── */

const SERVICES = [
  {
    numeral: "I",
    code: "SVC-001",
    title: "Residential Architecture",
    description:
      "From initial concept to final construction, we design homes that respond to their site, their climate, and the lives they'll contain. Every project begins with listening — to the land, to the light, and to the people who will call it home.",
    details: [
      "Site analysis & feasibility studies",
      "Schematic design & concept development",
      "Design development & construction documents",
      "Permitting & regulatory coordination",
      "Construction administration",
    ],
  },
  {
    numeral: "II",
    code: "SVC-002",
    title: "Renovation & Expansion",
    description:
      "Thoughtful transformation of existing structures. We honor what's already there while reimagining what's possible — adding space, light, and function without losing the character that makes a house a home.",
    details: [
      "Existing conditions assessment",
      "Adaptive reuse strategies",
      "Addition & expansion design",
      "Historic preservation consultation",
      "Material & finish specification",
    ],
  },
  {
    numeral: "III",
    code: "SVC-003",
    title: "Planning & Consultation",
    description:
      "Strategic guidance for complex projects. From feasibility studies and site analysis to permitting and construction coordination, we provide the architectural intelligence that turns vision into buildable reality.",
    details: [
      "Pre-design feasibility analysis",
      "Zoning & code research",
      "Consultant coordination",
      "Budget & schedule development",
      "Owner's representation",
    ],
  },
];

/* ─────────────────────────────────────────────
   Page Component
   ───────────────────────────────────────────── */

export default function ServicesPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <section
        className="relative flex items-end"
        style={{
          height: "60vh",
          minHeight: "400px",
          backgroundColor: "var(--bg-dark)",
          padding: "4vw",
        }}
      >
        {/* Blueprint grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(var(--blueprint-line) 1px, transparent 1px), linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div
          className="relative z-10 w-full"
          style={{ maxWidth: "1800px", margin: "0 auto" }}
        >
          <p
            className="text-caption mb-4"
            style={{ color: "rgba(245, 245, 243, 0.5)" }}
          >
            02 / Expertise
          </p>
          <h1
            className="font-display uppercase text-text-light"
            style={{
              fontWeight: 700,
              lineHeight: 0.9,
              fontSize: "clamp(3rem, 8vw, 7rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Services
          </h1>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section
        style={{
          backgroundColor: "var(--bg-light)",
          padding: "var(--spacing-section) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          {SERVICES.map((service, i) => (
            <div key={service.code}>
              {/* Blueprint divider */}
              <ScrollReveal>
                <Divider label={service.code} />
              </ScrollReveal>

              {/* Service content */}
              <div
                className="grid grid-cols-1 lg:grid-cols-12 gap-[4vw] items-start"
                style={{
                  paddingTop: "4vh",
                  paddingBottom: i < SERVICES.length - 1 ? "12vh" : "4vh",
                }}
              >
                {/* Large roman numeral */}
                <ScrollReveal
                  delay={0.1}
                  className="lg:col-span-3"
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: "clamp(6rem, 12vw, 12rem)",
                      lineHeight: 0.8,
                      color: "var(--accent)",
                      opacity: 0.15,
                      fontWeight: 800,
                    }}
                    aria-hidden="true"
                  >
                    {service.numeral}
                  </div>
                </ScrollReveal>

                {/* Title & description */}
                <ScrollReveal
                  delay={0.2}
                  className="lg:col-span-5"
                >
                  <h2
                    className="font-display uppercase"
                    style={{
                      fontWeight: 700,
                      lineHeight: 0.95,
                      fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-text-muted"
                    style={{
                      lineHeight: 1.8,
                      fontSize: "1rem",
                      maxWidth: "500px",
                    }}
                  >
                    {service.description}
                  </p>
                </ScrollReveal>

                {/* Detail list */}
                <ScrollReveal
                  delay={0.3}
                  className="lg:col-span-4"
                >
                  <div
                    className="pt-2"
                    style={{
                      borderLeft: "1px solid var(--blueprint-line)",
                      paddingLeft: "1.5rem",
                    }}
                  >
                    <p
                      className="text-figure text-text-muted mb-4"
                      style={{ letterSpacing: "0.15em" }}
                    >
                      SCOPE OF WORK
                    </p>
                    <ul className="space-y-3">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-text-muted"
                          style={{ fontSize: "0.9rem", lineHeight: 1.5 }}
                        >
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: "var(--accent)" }}
                            aria-hidden="true"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          ))}

          {/* ─── CTA ─── */}
          <ScrollReveal>
            <div
              className="text-center"
              style={{
                paddingTop: "var(--spacing-section)",
                borderTop: "1px solid var(--blueprint-line)",
              }}
            >
              <p
                className="text-text-muted mb-6"
                style={{ fontSize: "1.1rem", lineHeight: 1.7 }}
              >
                Every project begins with a conversation.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 no-underline text-caption transition-colors duration-300 hover:text-accent-hover"
                style={{ color: "var(--accent)" }}
              >
                Start a Conversation
                <span
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
