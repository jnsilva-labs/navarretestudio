import type { Metadata } from "next";
import Image from "next/image";
import Divider from "@/components/blueprint/Divider";
import RegistrationMarks from "@/components/blueprint/RegistrationMarks";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AboutVideoHero from "@/components/sections/AboutVideoHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Architecture rooted in place, designed for life. Learn about Gabriela Navarrete and the studio's approach to thoughtful, intentional design since 2010.",
  openGraph: {
    title: "About | Navarrete Studio",
    description: "Learn about Gabriela Navarrete and the studio's approach to thoughtful, intentional design since 2010.",
  },
};

/* ─────────────────────────────────────────────
   Testimonials
   ───────────────────────────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      "Gabriela designed our bedroom and bathroom, and her design instincts truly captured what we envisioned for the space.",
    name: "John Coole",
    location: "Shasta",
  },
  {
    quote:
      "She presented us with innovative solutions at every turn, always ensuring the design reflected both our personal style and how we actually live. The process felt truly collaborative.",
    name: "Ver\u00F3nica Velez",
    location: "Oakland",
  },
  {
    quote:
      "Working with Gabriela was an absolute pleasure. She carefully considered every element, transforming our open space into something stunning. I highly recommend her.",
    name: "Ryan Smith",
    location: "San Jos\u00E9",
  },
];

/* ─────────────────────────────────────────────
   Values
   ───────────────────────────────────────────── */

const VALUES = [
  {
    code: "01",
    title: "Site as Origin",
    description:
      "Every project begins with the land. We study topography, light patterns, prevailing winds, and the character of the neighborhood before we draw a single line.",
  },
  {
    code: "02",
    title: "Material Honesty",
    description:
      "We choose materials for their inherent beauty and integrity. Wood looks like wood. Concrete is celebrated, not concealed. Each material earns its place.",
  },
  {
    code: "03",
    title: "Spatial Generosity",
    description:
      "Great architecture makes life feel more expansive. We design rooms that breathe — where natural light reaches deep and indoor-outdoor boundaries dissolve.",
  },
  {
    code: "04",
    title: "Collaborative Process",
    description:
      "Architecture is a conversation, not a monologue. We listen to how you live, how you gather, what brings you joy — then we shape space around those truths.",
  },
];

/* ─────────────────────────────────────────────
   Page Component
   ───────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <main>
      {/* ─── Hero with Experience Video ─── */}
      <AboutVideoHero />

      {/* ─── Founder Section ─── */}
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
          <ScrollReveal>
            <Divider label="ABT-001" subtitle="FOUNDER" />
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[6vw] items-center">
            {/* Photo placeholder */}
            <ScrollReveal delay={0.1}>
              <RegistrationMarks
                aspectRatio="3/4"
                inset={16}
                size={18}
                color="var(--accent)"
                opacity={0.5}
              >
                <Image
                  src="/images/about/gabriela.avif"
                  alt="Gabriela Navarrete, Founder of Navarrete Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </RegistrationMarks>
              <p
                className="text-figure text-text-muted mt-3"
                style={{ letterSpacing: "0.15em" }}
              >
                FIG. 1: GABRIELA NAVARRETE, PRINCIPAL
              </p>
            </ScrollReveal>

            {/* Quote + bio */}
            <ScrollReveal delay={0.2}>
              <div>
                <blockquote
                  className="relative"
                  style={{
                    borderLeft: "2px solid var(--accent)",
                    paddingLeft: "1.5rem",
                    marginBottom: "3rem",
                  }}
                >
                  <p
                    className="font-display"
                    style={{
                      fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                      lineHeight: 1.3,
                      fontWeight: 500,
                      fontStyle: "italic",
                    }}
                  >
                    &ldquo;Designing a house is about creating a space that
                    reflects the people who will inhabit it. Great architecture
                    has the power to enhance the human experience and create
                    joy.&rdquo;
                  </p>
                  <cite
                    className="block text-caption text-text-muted mt-4 not-italic"
                  >
                    &mdash; Gabriela Navarrete, Founder
                  </cite>
                </blockquote>

                <div
                  style={{
                    borderTop: "1px solid var(--blueprint-line)",
                    paddingTop: "2rem",
                  }}
                >
                  <p
                    className="text-text-muted"
                    style={{
                      lineHeight: 1.8,
                      fontSize: "1rem",
                      maxWidth: "500px",
                    }}
                  >
                    Gabriela Navarrete founded the studio in 2010 with a vision
                    to create architecture that is as rooted in place as it is
                    responsive to the people who inhabit it. With a background
                    spanning Latin American and California design traditions, she
                    brings a unique perspective to each project — one that values
                    cultural depth, material integrity, and the poetic potential
                    of everyday spaces.
                  </p>
                  <p
                    className="text-caption text-accent mt-6"
                    style={{ letterSpacing: "0.2em" }}
                  >
                    Since 2010 &middot; Based in California
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── The Navarrete Experience ─── */}
      <section
        style={{
          backgroundColor: "var(--bg-dark)",
          color: "var(--text-light)",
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
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[6vw]">
              <div>
                <p
                  className="text-caption mb-6"
                  style={{ color: "rgba(245, 245, 243, 0.5)" }}
                >
                  The Navarrete Experience
                </p>
                <h2
                  className="font-display uppercase"
                  style={{
                    fontWeight: 700,
                    lineHeight: 0.9,
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  }}
                >
                  Architecture
                  <br />
                  <span style={{ color: "var(--accent)" }}>
                    Rooted in Place
                  </span>
                </h2>
              </div>

              <div>
                <p
                  style={{
                    lineHeight: 1.8,
                    fontSize: "1.05rem",
                    color: "rgba(245, 245, 243, 0.8)",
                  }}
                >
                  Our work draws from a rich intersection of influences — Latin
                  American warmth, California modernism, and the natural world.
                  We believe architecture should be as unique as the people it
                  serves. Every project is an opportunity to elevate daily life
                  through thoughtful, intentional design.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Values / Approach ─── */}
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
          <ScrollReveal>
            <Divider label="ABT-002" subtitle="APPROACH" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex items-start gap-[4vw] mb-[8vh]">
              <span className="font-display text-[1rem] text-accent font-bold">
                04
              </span>
              <h2
                className="font-display uppercase"
                style={{
                  fontWeight: 700,
                  lineHeight: 0.9,
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                }}
              >
                How We Work
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[4vw] gap-y-[6vh]">
            {VALUES.map((value, i) => (
              <ScrollReveal key={value.code} delay={0.1 + i * 0.1}>
                <div
                  style={{
                    borderLeft: "1px solid var(--blueprint-line)",
                    paddingLeft: "1.5rem",
                  }}
                >
                  <span
                    className="text-annotation text-accent block mb-3"
                    style={{ letterSpacing: "0.2em" }}
                  >
                    {value.code}
                  </span>
                  <h3
                    className="font-display uppercase mb-3"
                    style={{
                      fontWeight: 600,
                      fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
                      lineHeight: 1.1,
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="text-text-muted"
                    style={{
                      lineHeight: 1.7,
                      fontSize: "0.95rem",
                      maxWidth: "440px",
                    }}
                  >
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section
        style={{
          backgroundColor: "var(--surface-elevated)",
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
          <ScrollReveal>
            <Divider label="ABT-003" subtitle="TESTIMONIALS" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex items-start gap-[4vw] mb-[8vh]">
              <span className="font-display text-[1rem] text-accent font-bold">
                05
              </span>
              <h2
                className="font-display uppercase"
                style={{
                  fontWeight: 700,
                  lineHeight: 0.9,
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                }}
              >
                Client Voices
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[4vw]">
            {TESTIMONIALS.map((testimonial, i) => (
              <ScrollReveal key={testimonial.name} delay={0.1 + i * 0.15}>
                <div
                  className="relative h-full"
                  style={{
                    borderLeft: "2px solid var(--accent)",
                    paddingLeft: "1.5rem",
                  }}
                >
                  <p
                    className="text-text-main"
                    style={{
                      lineHeight: 1.7,
                      fontSize: "1rem",
                      fontStyle: "italic",
                      marginBottom: "2rem",
                    }}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div
                    style={{
                      borderTop: "1px solid var(--blueprint-line)",
                      paddingTop: "1rem",
                    }}
                  >
                    <p
                      className="text-annotation text-text-main"
                      style={{ letterSpacing: "0.15em" }}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-figure text-text-muted mt-1"
                      style={{ letterSpacing: "0.15em" }}
                    >
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
