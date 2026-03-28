/**
 * Annotation
 *
 * Blueprint-style metadata callout with monospace font, optional leader
 * line, and subtle decorative details. Used for project metadata like
 * square footage, materials, year — the way an architect would annotate
 * a drawing with leader lines pointing to specific elements.
 *
 * Usage:
 *   <Annotation label="Area" value="3,200 sq ft" />
 *   <Annotation label="Materials" value="White oak, Venetian plaster" leaderLine="left" />
 *
 *   // Inline group
 *   <Annotation.Group>
 *     <Annotation label="Type" value="Residential" />
 *     <Annotation label="Location" value="San Jose, CA" />
 *     <Annotation label="Year" value="2024" />
 *   </Annotation.Group>
 */

import { type ReactNode } from "react";

interface AnnotationProps {
  /** Label (e.g., "Area", "Materials") */
  label: string;
  /** Value text */
  value: string;
  /** Direction of the leader line, or none */
  leaderLine?: "left" | "right" | "none";
  /** Length of the leader line in pixels */
  leaderLength?: number;
  /** Additional CSS classes */
  className?: string;
  /** Light text for dark backgrounds */
  variant?: "light" | "dark";
}

interface AnnotationGroupProps {
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Layout direction */
  direction?: "row" | "column";
}

function AnnotationGroup({
  children,
  className = "",
  direction = "row",
}: AnnotationGroupProps) {
  return (
    <div
      className={`flex ${
        direction === "row"
          ? "flex-wrap items-baseline gap-x-8 gap-y-3"
          : "flex-col gap-3"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function AnnotationItem({
  label,
  value,
  leaderLine = "none",
  leaderLength = 24,
  className = "",
  variant = "light",
}: AnnotationProps) {
  const labelColor = variant === "dark" ? "text-text-light/40" : "text-text-muted";
  const valueColor = variant === "dark" ? "text-text-light/80" : "text-text-main";
  const lineColor =
    variant === "dark" ? "rgba(245, 245, 243, 0.15)" : "var(--blueprint-line)";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Left leader line */}
      {leaderLine === "left" && (
        <div className="flex items-center gap-1.5">
          <div
            className="h-px"
            style={{ width: leaderLength, background: lineColor }}
          />
          {/* Dot terminal */}
          <div
            className="w-1 h-1 rounded-full shrink-0"
            style={{ background: lineColor }}
          />
        </div>
      )}

      {/* Label + value stack */}
      <div className="flex flex-col">
        <span className={`text-figure ${labelColor} leading-none`}>
          {label}
        </span>
        <span className={`text-annotation ${valueColor} leading-none mt-1`}>
          {value}
        </span>
      </div>

      {/* Right leader line */}
      {leaderLine === "right" && (
        <div className="flex items-center gap-1.5">
          <div
            className="w-1 h-1 rounded-full shrink-0"
            style={{ background: lineColor }}
          />
          <div
            className="h-px"
            style={{ width: leaderLength, background: lineColor }}
          />
        </div>
      )}
    </div>
  );
}

// Compose the component with its sub-components
const Annotation = Object.assign(AnnotationItem, {
  Group: AnnotationGroup,
});

export default Annotation;
