/**
 * TitleBlock
 *
 * Project header styled like an architectural drawing title block:
 * brass left border accent, project name in display font, and a
 * metadata row showing type, location, year, and area — separated
 * by thin vertical dividers like fields on a drawing stamp.
 *
 * Usage:
 *   <TitleBlock
 *     title="Rose Garden Residence"
 *     metadata={[
 *       { label: "Type", value: "Residential" },
 *       { label: "Location", value: "San Jose, CA" },
 *       { label: "Year", value: "2024" },
 *       { label: "Area", value: "3,200 sq ft" },
 *     ]}
 *   />
 */

interface MetadataField {
  label: string;
  value: string;
}

interface TitleBlockProps {
  /** Project title */
  title: string;
  /** Optional subtitle or project number */
  subtitle?: string;
  /** Array of metadata fields to display */
  metadata?: MetadataField[];
  /** Additional CSS classes */
  className?: string;
  /** Use light text on dark backgrounds */
  variant?: "light" | "dark";
}

export default function TitleBlock({
  title,
  subtitle,
  metadata = [],
  className = "",
  variant = "light",
}: TitleBlockProps) {
  const textColor = variant === "dark" ? "text-text-light" : "text-text-main";
  const mutedColor = variant === "dark" ? "text-text-light/50" : "text-text-muted";
  const dividerColor =
    variant === "dark"
      ? "rgba(245, 245, 243, 0.15)"
      : "rgba(26, 26, 26, 0.1)";

  return (
    <div
      className={`brass-border-left ${className}`}
      style={{
        borderLeftColor: "var(--accent)",
        borderLeftWidth: "2px",
        borderLeftStyle: "solid",
        paddingLeft: "1.5rem",
      }}
    >
      {/* Subtitle / project number */}
      {subtitle && (
        <p className={`text-annotation ${mutedColor} mb-2`}>{subtitle}</p>
      )}

      {/* Project title */}
      <h3
        className={`font-display text-[clamp(1.25rem,2.5vw,2rem)] font-semibold uppercase tracking-tight leading-tight ${textColor}`}
      >
        {title}
      </h3>

      {/* Metadata row */}
      {metadata.length > 0 && (
        <div
          className="flex flex-wrap items-baseline gap-x-0 mt-4 pt-3"
          style={{ borderTop: `1px solid ${dividerColor}` }}
        >
          {metadata.map((field, index) => (
            <div key={field.label} className="flex items-baseline">
              {index > 0 && (
                <span
                  className="mx-3 h-3 w-px inline-block self-center"
                  style={{ background: dividerColor }}
                  aria-hidden="true"
                />
              )}
              <div className="flex items-baseline gap-2">
                <span className={`text-figure ${mutedColor}`}>
                  {field.label}
                </span>
                <span className={`text-annotation ${textColor}`}>
                  {field.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
