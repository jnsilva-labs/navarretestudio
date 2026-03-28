"use client";

/**
 * Blueprint Divider
 *
 * Architectural section separator: a gradient brass line that draws from
 * center outward, with a sheet label (A-101, A-102, etc.) in a bordered
 * box at the center. Mimics the section breaks on architectural drawing
 * sets where each sheet is numbered and catalogued.
 *
 * Usage:
 *   <Divider label="A-101" />
 *   <Divider label="A-102" subtitle="Floor Plan" />
 */

interface DividerProps {
  /** Sheet label, e.g. "A-101" */
  label: string;
  /** Optional subtitle below the label */
  subtitle?: string;
  /** Additional CSS classes on the wrapper */
  className?: string;
}

export default function Divider({ label, subtitle, className = "" }: DividerProps) {
  return (
    <div
      className={`relative flex items-center w-full py-12 ${className}`}
      role="separator"
      aria-label={`Section ${label}`}
    >
      {/* Left gradient line — fades from transparent to brass */}
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, var(--accent) 100%)",
          opacity: 0.35,
        }}
      />

      {/* Center label block */}
      <div className="relative mx-6 flex flex-col items-center">
        <div
          className="border px-5 py-2.5 flex flex-col items-center gap-0.5"
          style={{
            borderColor: "var(--blueprint-line)",
            background: "var(--bg-light)",
          }}
        >
          <span
            className="text-annotation tracking-[0.2em] leading-none"
            style={{ color: "var(--accent)" }}
          >
            {label}
          </span>
          {subtitle && (
            <span
              className="text-figure tracking-[0.15em] leading-none mt-1"
              style={{ color: "var(--text-muted)" }}
            >
              {subtitle}
            </span>
          )}
        </div>

        {/* Tiny tick marks above and below the box — architectural detail */}
        <div
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-px h-1.5"
          style={{ background: "var(--blueprint-line)" }}
        />
        <div
          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-px h-1.5"
          style={{ background: "var(--blueprint-line)" }}
        />
      </div>

      {/* Right gradient line — fades from brass to transparent */}
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(to left, transparent 0%, var(--accent) 100%)",
          opacity: 0.35,
        }}
      />
    </div>
  );
}
