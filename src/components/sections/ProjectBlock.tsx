"use client";

/**
 * ProjectBlock — Scrollytelling Unit
 *
 * The core portfolio unit that presents each project as an architectural
 * monograph spread. Uses the blueprint component system: Divider for
 * section breaks, RegistrationMarks on the hero image, FigureLabel on
 * supporting images, and TitleBlock for project metadata.
 *
 * Two-column grid with `reverse` prop for alternating layouts, creating
 * visual rhythm as the user scrolls through projects.
 *
 * Usage:
 *   <ProjectBlock
 *     code="A-101"
 *     title="Villa Casa"
 *     metadata={[
 *       { label: "Type", value: "Residential" },
 *       { label: "Location", value: "Valencia, Spain" },
 *     ]}
 *     heroImage={{ src: "...", alt: "..." }}
 *     supportImages={[
 *       { src: "...", alt: "..." },
 *       { src: "...", alt: "..." },
 *     ]}
 *     reverse={false}
 *   />
 */

import Image from "next/image";
import Divider from "@/components/blueprint/Divider";
import RegistrationMarks from "@/components/blueprint/RegistrationMarks";
import FigureLabel from "@/components/blueprint/FigureLabel";
import TitleBlock from "@/components/blueprint/TitleBlock";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ProjectImage {
  src: string;
  alt: string;
}

interface MetadataField {
  label: string;
  value: string;
}

interface ProjectBlockProps {
  /** Blueprint sheet code, e.g. "A-101" */
  code: string;
  /** Project title */
  title: string;
  /** Optional divider subtitle */
  dividerSubtitle?: string;
  /** Metadata fields for the title block */
  metadata?: MetadataField[];
  /** Main hero image (16:10 aspect ratio) */
  heroImage: ProjectImage;
  /** Two supporting images (4:3 aspect ratio) */
  supportImages: [ProjectImage, ProjectImage];
  /** Reverse the grid layout for visual alternation */
  reverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

function SupportImage({
  src,
  alt,
  figNumber,
}: {
  src: string;
  alt: string;
  figNumber: number;
}) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden group/support">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-all duration-[600ms] ease-slow filter grayscale-[30%] group-hover/support:grayscale-0 group-hover/support:scale-[1.02]"
      />
      <RegistrationMarks
        inset={6}
        size={12}
        className="absolute inset-0"
      >
        <div className="w-full h-full" />
      </RegistrationMarks>
      <FigureLabel number={figNumber} />
    </div>
  );
}

export default function ProjectBlock({
  code,
  title,
  dividerSubtitle,
  metadata = [],
  heroImage,
  supportImages,
  reverse = false,
  className = "",
}: ProjectBlockProps) {
  return (
    <article
      className={`relative ${className}`}
      style={{ padding: "10vh 0" }}
    >
      {/* Blueprint divider — the architectural sheet separator */}
      <ScrollReveal>
        <Divider label={code} subtitle={dividerSubtitle} />
      </ScrollReveal>

      {/* Two-column project grid */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-[3vw] items-start"
        style={{
          direction: reverse ? "rtl" : "ltr",
        }}
      >
        {/* Column 1: Hero image + Title block */}
        <div style={{ direction: "ltr" }}>
          <ScrollReveal delay={0.1}>
            <RegistrationMarks aspectRatio="16/10" inset={16} size={18}>
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </RegistrationMarks>
          </ScrollReveal>

          {/* Title block with brass left border */}
          <ScrollReveal delay={0.2}>
            <div
              className="mt-8 pt-6"
              style={{
                borderTop: "1px solid rgba(200, 169, 126, 0.3)",
              }}
            >
              <TitleBlock title={title} metadata={metadata} />
            </div>
          </ScrollReveal>
        </div>

        {/* Column 2: Two supporting images in a 2-up grid */}
        <div style={{ direction: "ltr", paddingTop: "2rem" }}>
          <ScrollReveal delay={0.3}>
            <div className="grid grid-cols-2 gap-[1.5vw]">
              <SupportImage
                src={supportImages[0].src}
                alt={supportImages[0].alt}
                figNumber={1}
              />
              <SupportImage
                src={supportImages[1].src}
                alt={supportImages[1].alt}
                figNumber={2}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </article>
  );
}
