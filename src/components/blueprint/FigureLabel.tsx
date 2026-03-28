/**
 * FigureLabel
 *
 * Small monospace callout label: "FIG. 1", "FIG. 2", etc. Positioned
 * absolute bottom-right by default, with a warm parchment background
 * chip. Like the figure labels on plates in architectural publications
 * and technical monographs.
 *
 * Usage:
 *   <div className="relative">
 *     <Image ... />
 *     <FigureLabel number={1} />
 *   </div>
 *
 *   <FigureLabel number={3} caption="East Elevation" />
 */

interface FigureLabelProps {
  /** Figure number */
  number: number;
  /** Optional caption text after the figure number */
  caption?: string;
  /** Position within the parent container */
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  /** Additional CSS classes */
  className?: string;
}

export default function FigureLabel({
  number,
  caption,
  position = "bottom-right",
  className = "",
}: FigureLabelProps) {
  const positionClasses: Record<string, string> = {
    "bottom-right": "bottom-3 right-3",
    "bottom-left": "bottom-3 left-3",
    "top-right": "top-3 right-3",
    "top-left": "top-3 left-3",
  };

  return (
    <div
      className={`absolute ${positionClasses[position]} z-10 hidden sm:block ${className}`}
      aria-label={`Figure ${number}${caption ? `: ${caption}` : ""}`}
    >
      <div
        className="px-2.5 py-1.5 backdrop-blur-sm"
        style={{
          background: "rgba(245, 240, 232, 0.85)",
          border: "1px solid var(--blueprint-line)",
        }}
      >
        <span className="text-figure text-text-muted">
          FIG. {number}
          {caption && (
            <span className="ml-2 text-text-muted/70">{caption}</span>
          )}
        </span>
      </div>
    </div>
  );
}
