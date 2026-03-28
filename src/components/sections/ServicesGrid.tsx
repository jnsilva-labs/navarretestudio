"use client";

/**
 * ServicesGrid
 *
 * 3-column grid with Roman numerals (I, II, III). Each service card
 * has the numeral in brass Syne, title in Syne uppercase, and
 * description in Inter light. Staggered reveal on scroll.
 *
 * Section is numbered "02" in brass with "Expertise" heading,
 * matching the Variant export design.
 */

import ScrollReveal from "@/components/ui/ScrollReveal";

interface Service {
  numeral: string;
  title: string;
  description: string;
}

interface ServicesGridProps {
  /** Section number displayed in brass */
  sectionNumber?: string;
  /** Section heading */
  heading?: string;
  /** Array of services to display */
  services?: Service[];
  /** Additional CSS classes */
  className?: string;
}

const DEFAULT_SERVICES: Service[] = [
  {
    numeral: "I",
    title: "Architecture",
    description:
      "From initial conceptualization to final structural realization, we design monolithic, context-aware buildings that stand the test of time, focusing on material truth and spatial purity.",
  },
  {
    numeral: "II",
    title: "Interior Curation",
    description:
      "Extending the architectural logic inward. We craft bespoke interior environments where lighting, materiality, and custom detailing converge to create cohesive atmospheric experiences.",
  },
  {
    numeral: "III",
    title: "Master Planning",
    description:
      "Large-scale structural choreography. We develop comprehensive master plans that harmoniously integrate complex functional requirements with the natural topography and urban fabric.",
  },
];

export default function ServicesGrid({
  sectionNumber = "02",
  heading = "Expertise",
  services = DEFAULT_SERVICES,
  className = "",
}: ServicesGridProps) {
  return (
    <section
      id="services"
      className={`relative ${className}`}
      style={{
        backgroundColor: "var(--bg-light)",
        padding: "15vh 4vw",
      }}
    >
      <div style={{ maxWidth: "1800px", margin: "0 auto" }}>
        {/* Section header */}
        <ScrollReveal>
          <div
            className="flex items-start gap-[4vw]"
            style={{ marginBottom: "0" }}
          >
            <span className="font-display text-[1rem] text-accent font-bold">
              {sectionNumber}
            </span>
            <h2
              className="font-display uppercase"
              style={{
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: "-0.02em",
                fontSize: "clamp(2.5rem, 5vw, 5rem)",
              }}
            >
              {heading}
            </h2>
          </div>
        </ScrollReveal>

        {/* Services grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-[4vw] md:gap-[4vw]"
          style={{
            marginTop: "10vh",
            borderTop: "1px solid rgba(26, 26, 26, 0.1)",
            paddingTop: "5vh",
          }}
        >
          {services.map((service, i) => (
            <ScrollReveal key={service.numeral} delay={i * 0.1}>
              <div className="flex flex-col gap-6">
                {/* Roman numeral in brass */}
                <span className="font-display text-accent font-bold text-[1.2rem]">
                  {service.numeral}
                </span>

                {/* Service title */}
                <h3
                  className="font-display uppercase"
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 600,
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-text-muted"
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
