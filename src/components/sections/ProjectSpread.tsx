"use client";

/**
 * ProjectSpread
 *
 * 5 unique editorial layout variants for featured projects on the home page.
 * Each variant creates a genuinely different visual composition — like turning
 * pages in a luxury architecture monograph.
 *
 * Variants:
 *   1. "cinematic"  — Full-width hero + asymmetric detail images below
 *   2. "split"      — 7/5 column split: large image left, text+detail right
 *   3. "grid"       — 3-column magazine grid with spanning hero
 *   4. "panoramic"  — Ultra-wide 21:9 hero + offset detail images
 *   5. "immersive"  — Massive display type left, hero image right, full-width detail below
 *
 * Uses existing blueprint components (RegistrationMarks, FigureLabel, TitleBlock)
 * and animation components (ScrollReveal, ImageReveal) throughout.
 */

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import RegistrationMarks from "@/components/blueprint/RegistrationMarks";
import FigureLabel from "@/components/blueprint/FigureLabel";
import TitleBlock from "@/components/blueprint/TitleBlock";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import type { Project } from "@/lib/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SpreadVariant = "cinematic" | "split" | "grid" | "panoramic" | "immersive";

interface ProjectSpreadProps {
  /** Layout variant */
  variant: SpreadVariant;
  /** Project data from lib/projects.ts */
  project: Project;
  /** Additional CSS classes */
  className?: string;
}

/* ═════════════════════════════════════════════════════════════════════
   SHARED: Parallax hook for images
   ═════════════════════════════════════════════════════════════════════ */

function useParallax(speed = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const anim = gsap.to(el, {
      yPercent: speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => { anim.kill(); };
  }, [speed]);

  return ref;
}

/* ═════════════════════════════════════════════════════════════════════
   VARIANT 1: CINEMATIC
   Full-width hero → asymmetric detail pair below
   ═════════════════════════════════════════════════════════════════════ */

function CinematicSpread({ project }: { project: Project }) {
  const parallaxRef = useParallax(0.08);

  return (
    <div className="space-y-[3vh]">
      {/* Full-width hero image */}
      <div className="relative">
        <RegistrationMarks aspectRatio="16/9">
          <ImageReveal
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            fill
            sizes="100vw"
            aspectRatio="16/9"
            wrapperClassName="w-full"
          />
        </RegistrationMarks>

        {/* Title overlay at bottom-left with glass treatment */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div
            className="p-6 sm:p-10 md:p-14 max-w-2xl"
            style={{
              background: "rgba(15, 15, 15, 0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <Link href={`/work/${project.slug}`} className="group block no-underline">
              <p className="text-annotation tracking-[0.2em] mb-2" style={{ color: "var(--accent)" }}>
                {project.code}
              </p>
              <h3
                className="font-display uppercase text-text-light group-hover:text-accent transition-colors duration-500"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  lineHeight: 1,
                }}
              >
                {project.title}
              </h3>
              <p className="text-figure text-text-light/50 mt-3">
                {project.location} &middot; {project.year} &middot; {project.area}
              </p>
            </Link>
          </div>
        </div>
      </div>

      {/* Asymmetric detail pair — large + portrait */}
      <div
        ref={parallaxRef}
        className="grid gap-[2vw]"
        style={{
          gridTemplateColumns: "5fr 4fr",
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
          maxWidth: "1800px",
          margin: "0 auto",
        }}
      >
        <ScrollReveal delay={0.1}>
          <div className="relative">
            <RegistrationMarks aspectRatio="4/3">
              <Image
                src={project.supportImages[0].src}
                alt={project.supportImages[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={1} />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.25}>
          <div className="relative">
            <RegistrationMarks aspectRatio="3/4">
              <Image
                src={project.supportImages[1].src}
                alt={project.supportImages[1].alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={2} />
          </div>
        </ScrollReveal>
      </div>

      {/* Bottom row — three equal thumbnails */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-[2vw]"
        style={{
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
          maxWidth: "1800px",
          margin: "0 auto",
        }}
      >
        {project.supportImages.slice(2, 5).map((img, i) => (
          <ScrollReveal key={img.src} delay={0.15 + i * 0.1}>
            <div className="relative">
              <RegistrationMarks aspectRatio="4/3">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={3 + i} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   VARIANT 2: SPLIT
   7-col image left, 5-col text+detail right
   ═════════════════════════════════════════════════════════════════════ */

function SplitSpread({ project }: { project: Project }) {
  const imageParallax = useParallax(0.06);

  return (
    <div className="space-y-[3vh]">
      <div
        className="grid gap-[4vw] items-start spread-split"
        style={{
          maxWidth: "1800px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
        }}
      >
        {/* Left: large image, starts higher on desktop */}
        <div ref={imageParallax} className="md:-mt-[60px]">
          <ScrollReveal>
            <RegistrationMarks aspectRatio="4/5">
              <ImageReveal
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                aspectRatio="4/5"
                wrapperClassName="w-full"
                direction="left"
              />
            </RegistrationMarks>
          </ScrollReveal>
          <div className="relative">
            <FigureLabel number={1} position="bottom-left" />
          </div>
        </div>

        {/* Right: text + small detail */}
        <div className="flex flex-col gap-[4vh] pt-[6vh]">
          <ScrollReveal delay={0.15}>
            <TitleBlock
              title={project.title}
              subtitle={project.code}
              metadata={[
                { label: "Location", value: project.location },
                { label: "Year", value: project.year },
                { label: "Area", value: project.area },
              ]}
            />
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p
              className="font-body leading-relaxed"
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                maxWidth: "420px",
              }}
            >
              {project.description}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2 no-underline text-caption transition-colors duration-300 hover:text-accent-hover"
              style={{ color: "var(--accent)" }}
            >
              View project
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </ScrollReveal>

          {/* Detail image below text */}
          <ScrollReveal delay={0.5}>
            <div className="relative">
              <RegistrationMarks aspectRatio="3/2">
                <Image
                  src={project.supportImages[0].src}
                  alt={project.supportImages[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={2} />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom strip — three additional images */}
      <div
        className="grid grid-cols-3 gap-[2vw]"
        style={{
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
          maxWidth: "1800px",
          margin: "0 auto",
        }}
      >
        {project.supportImages.slice(1, 4).map((img, i) => (
          <ScrollReveal key={img.src} delay={0.15 + i * 0.1}>
            <div className="relative">
              <RegistrationMarks aspectRatio="3/2">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 30vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={3 + i} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   VARIANT 3: GRID
   Magazine-style 3-column grid with spanning hero
   ═════════════════════════════════════════════════════════════════════ */

function GridSpread({ project }: { project: Project }) {
  return (
    <div
      className="space-y-[3vh]"
      style={{
        maxWidth: "1800px",
        margin: "0 auto",
        padding: "0 clamp(1.25rem, 4vw, 4vw)",
      }}
    >
      <div className="grid gap-[2vw] spread-grid">
        {/* Top-left: square thumbnail 1 */}
        <ScrollReveal delay={0.1}>
          <div className="relative">
            <RegistrationMarks aspectRatio="1/1">
              <Image
                src={project.supportImages[0].src}
                alt={project.supportImages[0].alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={1} position="top-left" />
          </div>
        </ScrollReveal>

        {/* Bottom-left: square thumbnail 2 */}
        <ScrollReveal delay={0.2}>
          <div className="relative">
            <RegistrationMarks aspectRatio="1/1">
              <Image
                src={project.supportImages[1].src}
                alt={project.supportImages[1].alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={2} position="top-left" />
          </div>
        </ScrollReveal>

        {/* Right: hero image spanning both rows */}
        <div className="spread-grid-hero">
          <ScrollReveal>
            <RegistrationMarks aspectRatio="3/4" className="h-full">
              <ImageReveal
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                aspectRatio="3/4"
                wrapperClassName="w-full h-full"
                direction="right"
              />
            </RegistrationMarks>
          </ScrollReveal>
        </div>

        {/* Title block below left columns */}
        <div className="flex items-end pb-2 spread-grid-title">
          <ScrollReveal delay={0.3}>
            <TitleBlock
              title={project.title}
              subtitle={project.code}
              metadata={[
                { label: "Type", value: project.category.charAt(0).toUpperCase() + project.category.slice(1) },
                { label: "Location", value: project.location },
                { label: "Year", value: project.year },
                { label: "Area", value: project.area },
              ]}
            />
          </ScrollReveal>
        </div>
      </div>

      {/* Additional detail images — wide pair */}
      <div className="grid grid-cols-2 gap-[2vw]">
        {project.supportImages.slice(2, 4).map((img, i) => (
          <ScrollReveal key={img.src} delay={0.15 + i * 0.1}>
            <div className="relative">
              <RegistrationMarks aspectRatio="16/9">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={3 + i} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   VARIANT 4: PANORAMIC
   Ultra-wide hero (21:9) + single-line metadata + offset detail pair
   ═════════════════════════════════════════════════════════════════════ */

function PanoramicSpread({ project }: { project: Project }) {
  return (
    <div className="space-y-[3vh]">
      {/* Ultra-wide panoramic image */}
      <div style={{ padding: "0 4vw", maxWidth: "1800px", margin: "0 auto" }}>
        <ScrollReveal>
          <RegistrationMarks aspectRatio="21/9">
            <ImageReveal
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              sizes="100vw"
              aspectRatio="21/9"
              wrapperClassName="w-full"
              style={{ objectPosition: "center 40%" }}
            />
          </RegistrationMarks>
        </ScrollReveal>
      </div>

      {/* Single-line metadata */}
      <ScrollReveal delay={0.15}>
        <div
          className="flex items-center justify-center gap-4 flex-wrap"
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 clamp(1.25rem, 4vw, 4vw)",
          }}
        >
          <Link
            href={`/work/${project.slug}`}
            className="no-underline hover:text-accent transition-colors duration-300"
          >
            <span
              className="font-display uppercase text-[clamp(1rem,2vw,1.5rem)] font-semibold"
              style={{ letterSpacing: "0.05em" }}
            >
              {project.title}
            </span>
          </Link>
          <span className="text-text-muted/30 select-none">&mdash;&mdash;&mdash;</span>
          <span className="text-annotation text-text-muted">{project.location}</span>
          <span className="text-text-muted/30 select-none">&mdash;&mdash;&mdash;</span>
          <span className="text-annotation text-text-muted">{project.year}</span>
        </div>
      </ScrollReveal>

      {/* Offset detail pair */}
      <div
        className="grid gap-[3vw]"
        style={{
          gridTemplateColumns: "1fr 1fr",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 8vw, 8vw)",
        }}
      >
        <ScrollReveal delay={0.2}>
          <div className="relative" style={{ transform: "translateY(-40px)" }}>
            <RegistrationMarks aspectRatio="4/3">
              <Image
                src={project.supportImages[0].src}
                alt={project.supportImages[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={1} />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.35}>
          <div className="relative" style={{ transform: "translateY(20px)" }}>
            <RegistrationMarks aspectRatio="4/3">
              <Image
                src={project.supportImages[1].src}
                alt={project.supportImages[1].alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </RegistrationMarks>
            <FigureLabel number={2} />
          </div>
        </ScrollReveal>
      </div>

      {/* Bottom row — two more detail images at full width */}
      <div
        className="grid grid-cols-2 gap-[2vw]"
        style={{
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
          maxWidth: "1800px",
          margin: "0 auto",
        }}
      >
        {project.supportImages.slice(2, 4).map((img, i) => (
          <ScrollReveal key={img.src} delay={0.2 + i * 0.1}>
            <div className="relative">
              <RegistrationMarks aspectRatio="3/2">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={3 + i} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   VARIANT 5: IMMERSIVE
   Massive display type left, hero right, full-width cinematic detail below
   ═════════════════════════════════════════════════════════════════════ */

function ImmersiveSpread({ project }: { project: Project }) {
  const detailParallax = useParallax(0.05);

  return (
    <div className="space-y-[3vh]">
      {/* Top row: massive text left + hero image right */}
      <div
        className="grid gap-[4vw] items-center spread-immersive"
        style={{
          maxWidth: "1800px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
        }}
      >
        {/* Left: massive project name */}
        <ScrollReveal direction="left">
          <div className="flex flex-col justify-center">
            <p className="text-annotation tracking-[0.2em] mb-4" style={{ color: "var(--accent)" }}>
              {project.code}
            </p>
            <Link href={`/work/${project.slug}`} className="no-underline group">
              <h3
                className="font-display uppercase group-hover:text-accent transition-colors duration-500"
                style={{
                  fontSize: "clamp(3rem, 8vw, 7rem)",
                  fontWeight: 800,
                  lineHeight: 0.85,
                  letterSpacing: "-0.03em",
                  color: "var(--text-main)",
                }}
              >
                {project.title}
              </h3>
            </Link>
            <p
              className="font-body mt-6 leading-relaxed"
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                maxWidth: "400px",
              }}
            >
              {project.excerpt}
            </p>
            <div className="mt-6">
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex items-center gap-2 no-underline text-caption transition-colors duration-300 hover:text-accent-hover"
                style={{ color: "var(--accent)" }}
              >
                Explore project
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: hero image */}
        <ScrollReveal delay={0.1}>
          <RegistrationMarks aspectRatio="3/4">
            <ImageReveal
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              aspectRatio="3/4"
              wrapperClassName="w-full"
              direction="right"
            />
          </RegistrationMarks>
        </ScrollReveal>
      </div>

      {/* Full-width cinematic detail image */}
      <div ref={detailParallax} style={{ padding: "0 4vw", maxWidth: "1800px", margin: "0 auto" }}>
        <ScrollReveal delay={0.2}>
          <RegistrationMarks aspectRatio="21/9">
            <ImageReveal
              src={project.supportImages[0].src}
              alt={project.supportImages[0].alt}
              fill
              sizes="100vw"
              aspectRatio="21/9"
              wrapperClassName="w-full"
              style={{ objectPosition: "center 30%" }}
            />
          </RegistrationMarks>
        </ScrollReveal>
      </div>

      {/* Bottom row — three detail thumbnails */}
      <div
        className="grid grid-cols-3 gap-[2vw]"
        style={{
          padding: "0 clamp(1.25rem, 4vw, 4vw)",
          maxWidth: "1800px",
          margin: "0 auto",
        }}
      >
        {project.supportImages.slice(1, 4).map((img, i) => (
          <ScrollReveal key={img.src} delay={0.15 + i * 0.1}>
            <div className="relative">
              <RegistrationMarks aspectRatio="4/3">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 30vw"
                  className="object-cover"
                />
              </RegistrationMarks>
              <FigureLabel number={2 + i} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════════════════ */

export default function ProjectSpread({
  variant,
  project,
  className = "",
}: ProjectSpreadProps) {
  const SpreadComponent = {
    cinematic: CinematicSpread,
    split: SplitSpread,
    grid: GridSpread,
    panoramic: PanoramicSpread,
    immersive: ImmersiveSpread,
  }[variant];

  return (
    <article
      className={className}
      style={{
        paddingTop: "4vh",
        paddingBottom: "4vh",
      }}
      aria-label={`${project.title} project`}
    >
      <SpreadComponent project={project} />
    </article>
  );
}
