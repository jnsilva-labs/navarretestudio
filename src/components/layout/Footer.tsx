"use client";

/**
 * Footer
 *
 * Dark bg (#0F0F0F) footer with massive Syne "Navarrete Studio" text
 * on the left, contact information on the right. Bottom bar with
 * copyright and attribution. Matches the Variant export styling exactly.
 */

import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative"
      style={{
        backgroundColor: "var(--bg-dark)",
        color: "var(--text-light)",
        padding: "10vh clamp(1.25rem, 4vw, 4vw) clamp(1.25rem, 4vw, 4vw)",
      }}
    >
      {/* Top section: big text + contact */}
      <ScrollReveal>
        <div
          className="flex flex-col lg:flex-row justify-between lg:items-end gap-[4vh]"
          style={{
            marginBottom: "10vh",
            paddingBottom: "4vh",
            borderBottom: "1px solid rgba(245, 245, 243, 0.1)",
            maxWidth: "1800px",
            margin: "0 auto 10vh",
          }}
        >
          {/* Massive studio name */}
          <div
            className="font-display uppercase"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: "var(--text-light)",
            }}
          >
            Navarrete
            <br />
            Studio
          </div>

          {/* Contact info */}
          <div className="lg:text-right">
            <a
              href="mailto:info@navarretestudio.com"
              className="block text-[1.5rem] mb-2 no-underline transition-colors duration-300 hover:text-accent"
              style={{ color: "var(--text-light)" }}
            >
              info@navarretestudio.com
            </a>
            <p className="text-caption text-text-muted mt-4">
              +1 (408) 555-0192
              <br />
              San Jose, California
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Bottom bar */}
      <ScrollReveal delay={0.1}>
        <div
          className="flex flex-col sm:flex-row justify-between items-center text-caption text-text-muted"
          style={{ maxWidth: "1800px", margin: "0 auto" }}
        >
          <p>&copy; {new Date().getFullYear()} Navarrete Studio.</p>
          <p>Design by Architecture</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
