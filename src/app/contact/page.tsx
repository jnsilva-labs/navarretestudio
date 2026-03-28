import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation about your project. Tell us where it is, what you're imagining, and what matters most to you. Navarrete Studio, San Jose, California.",
  openGraph: {
    title: "Contact | Navarrete Studio",
    description: "Start a conversation about your next architecture project with Navarrete Studio.",
  },
};

export default function ContactPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <section
        className="relative flex items-end"
        style={{
          height: "50vh",
          minHeight: "350px",
          backgroundColor: "var(--bg-dark)",
          padding: "4vw",
        }}
      >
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
            05 / Connect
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
            Contact
          </h1>
        </div>
      </section>

      {/* ─── Split Layout: Info + Form ─── */}
      <section
        style={{
          backgroundColor: "var(--bg-light)",
          padding: "var(--spacing-section) 0",
        }}
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-[6vw]"
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          {/* Left column: Blueprint title block with contact info */}
          <ScrollReveal>
            <div>
              {/* Title block styling */}
              <div
                style={{
                  borderLeft: "2px solid var(--accent)",
                  paddingLeft: "1.5rem",
                  marginBottom: "3rem",
                }}
              >
                <p
                  className="text-annotation text-text-muted mb-3"
                  style={{ letterSpacing: "0.2em" }}
                >
                  CNT-001
                </p>
                <h2
                  className="font-display uppercase"
                  style={{
                    fontWeight: 700,
                    lineHeight: 0.95,
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    marginBottom: "1rem",
                  }}
                >
                  Start a
                  <br />
                  Conversation
                </h2>
                <p
                  className="text-text-muted"
                  style={{
                    lineHeight: 1.7,
                    fontSize: "1rem",
                    maxWidth: "400px",
                  }}
                >
                  Tell us about your project — where it is, what you&apos;re
                  imagining, and what matters most to you. We&apos;ll take it
                  from there.
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-6">
                <div>
                  <p
                    className="text-figure text-text-muted mb-1"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    EMAIL
                  </p>
                  <a
                    href="mailto:info@navarretestudio.com"
                    className="text-text-main no-underline transition-colors duration-300 hover:text-accent"
                    style={{ fontSize: "1.1rem" }}
                  >
                    info@navarretestudio.com
                  </a>
                </div>

                <div>
                  <p
                    className="text-figure text-text-muted mb-1"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    PHONE
                  </p>
                  <a
                    href="tel:+14085550192"
                    className="text-text-main no-underline transition-colors duration-300 hover:text-accent"
                    style={{ fontSize: "1.1rem" }}
                  >
                    +1 (408) 555-0192
                  </a>
                </div>

                <div>
                  <p
                    className="text-figure text-text-muted mb-1"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    LOCATION
                  </p>
                  <p className="text-text-main" style={{ fontSize: "1.1rem" }}>
                    San Jose, California
                  </p>
                </div>

                {/* Social links placeholder */}
                <div
                  className="pt-6"
                  style={{ borderTop: "1px solid var(--blueprint-line)" }}
                >
                  <p
                    className="text-figure text-text-muted mb-3"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    FOLLOW
                  </p>
                  <div className="flex gap-6">
                    {["Instagram", "LinkedIn", "Pinterest"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-caption text-text-muted no-underline transition-colors duration-300 hover:text-accent"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="mt-12 relative overflow-hidden"
                style={{
                  aspectRatio: "16/9",
                  backgroundColor: "var(--bg-dark)",
                  border: "1px solid var(--blueprint-line)",
                }}
              >
                {/* Blueprint grid as map placeholder */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(200, 169, 126, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(200, 169, 126, 0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                  aria-hidden="true"
                />
                {/* Location marker */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="w-3 h-3 rounded-full mx-auto mb-3"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    <p
                      className="text-figure"
                      style={{
                        color: "rgba(245, 245, 243, 0.5)",
                        letterSpacing: "0.15em",
                      }}
                    >
                      SAN JOSE, CA
                    </p>
                    <p
                      className="text-figure mt-1"
                      style={{
                        color: "rgba(245, 245, 243, 0.3)",
                        letterSpacing: "0.15em",
                      }}
                    >
                      37.3382&deg; N, 121.8863&deg; W
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column: Contact form */}
          <ScrollReveal delay={0.2}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
