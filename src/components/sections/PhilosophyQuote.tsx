"use client";

/**
 * PhilosophyQuote
 *
 * Full-width dark section with a large centered Syne quote. The key
 * phrase "shape light" is rendered in italic brass as the visual accent.
 * Uses SplitText for a dramatic word-by-word reveal on scroll.
 *
 * This is the cinematic interlude between the project scrollytelling
 * and the services grid — a moment of editorial breathing room.
 */

import SplitText from "@/components/ui/SplitText";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface PhilosophyQuoteProps {
  /** The quote text (supports simple HTML for emphasis) */
  quote?: string;
  /** The italic accent phrase within the quote */
  accentPhrase?: string;
  /** Attribution line */
  attribution?: string;
  /** Additional CSS classes */
  className?: string;
}

export default function PhilosophyQuote({
  quote = "We do not build merely to enclose space. We build to shape light, to define silence, and to articulate the human experience within the landscape.",
  accentPhrase = "shape light",
  attribution = "Studio Philosophy",
  className = "",
}: PhilosophyQuoteProps) {
  // Split the quote around the accent phrase to wrap it in <em>
  const parts = quote.split(accentPhrase);

  return (
    <section
      id="philosophy"
      className={`relative flex items-center justify-center text-center ${className}`}
      style={{
        backgroundColor: "var(--bg-dark)",
        color: "var(--text-light)",
        padding: "25vh 0",
        minHeight: "60vh",
      }}
    >
      <div
        className="w-full"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 4vw",
        }}
      >
        {/* Quote with word-by-word reveal */}
        <SplitText
          as="blockquote"
          type="words"
          stagger={0.035}
          duration={0.9}
          yOffset={15}
          fromOpacity={0.08}
          triggerStart="top 80%"
          className="font-display mb-12"
          style={{
            fontSize: "clamp(2rem, 5vw, 4.5rem)",
            lineHeight: 1.1,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: "var(--text-light)",
          }}
        >
          &ldquo;{parts[0]}
          <span style={{ fontWeight: 700, color: "var(--accent)" }}>
            {accentPhrase}
          </span>
          {parts[1]}&rdquo;
        </SplitText>

        {/* Attribution */}
        <ScrollReveal delay={0.6}>
          <p className="text-caption text-text-muted">
            &mdash; {attribution}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
