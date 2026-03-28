"use client";

/**
 * Hero Section
 *
 * Full-viewport hero with:
 * 1. Three image crossfade (CSS animation, 8s intervals over 24s cycle)
 * 2. Three.js wireframe layer (R3F IcosahedronGeometry, brass wireframe
 *    at 15% opacity, mix-blend-mode: screen, slow rotation)
 * 3. Massive "Navarrete Studio" text in Syne
 * 4. Hero meta bar at bottom with brass accent
 *
 * The Three.js layer is lazy-loaded to avoid blocking initial paint.
 */

import { Suspense, lazy } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Lazy load the Three.js scene to avoid blocking LCP
const WireframeScene = lazy(() => import("./HeroWireframe"));

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    alt: "Modern architecture exterior with clean geometric lines",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    alt: "Minimalist interior with natural light flooding the space",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    alt: "Residential architecture with warm material palette",
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden flex items-end"
      style={{
        height: "100dvh",
        backgroundColor: "var(--bg-dark)",
      }}
    >
      {/* Background image crossfade */}
      <div className="absolute inset-0 z-[1]">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 hero-crossfade"
            style={{
              animationDelay: `${i * 8}s`,
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{
                filter: "brightness(0.6) contrast(1.1)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Three.js wireframe layer */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ mixBlendMode: "screen" }}
      >
        <Suspense fallback={null}>
          <WireframeScene />
        </Suspense>
      </div>

      {/* Hero content */}
      <div
        className="relative z-10 w-full flex flex-col gap-[2vh]"
        style={{
          padding: "4vw",
          color: "var(--text-light)",
        }}
      >
        {/* Monograph tag */}
        <ScrollReveal>
          <p className="text-caption text-accent font-medium">
            Monograph / 2024
          </p>
        </ScrollReveal>

        {/* Studio name — the massive centerpiece */}
        <ScrollReveal delay={0.1}>
          <h1
            className="font-display uppercase hero-title-bleed"
            style={{
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              fontSize: "clamp(4rem, 12vw, 10rem)",
            }}
          >
            Navarrete
            <br />
            Studio
          </h1>
        </ScrollReveal>

        {/* Meta bar at bottom */}
        <ScrollReveal delay={0.2}>
          <div
            className="flex justify-between items-end w-full"
            style={{
              borderTop: "1px solid rgba(245, 245, 243, 0.2)",
              paddingTop: "1.5rem",
              marginTop: "2rem",
            }}
          >
            <p className="text-caption text-accent font-medium">
              Architecture &amp; Design
            </p>
            <p className="text-caption text-accent font-medium hidden sm:block">
              Scroll to explore
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* CSS for hero crossfade animation */}
      <style jsx>{`
        .hero-title-bleed {
          background-image: url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2187&auto=format&fit=crop');
          background-size: cover;
          background-position: center 30%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: brightness(1.3) contrast(1.2) saturate(1.1);
          animation: titleBleedShimmer 24s ease-in-out infinite;
        }

        @keyframes titleBleedShimmer {
          0%, 100% {
            background-position: center 30%;
            filter: brightness(1.3) contrast(1.2) saturate(1.1);
          }
          33% {
            background-position: center 40%;
            filter: brightness(1.4) contrast(1.15) saturate(1.2);
          }
          66% {
            background-position: center 25%;
            filter: brightness(1.2) contrast(1.25) saturate(1.05);
          }
        }

        .hero-crossfade {
          opacity: 0;
          animation: heroFade 24s infinite;
        }

        @keyframes heroFade {
          0% {
            opacity: 0;
            transform: scale(1.05);
          }
          8% {
            opacity: 1;
            transform: scale(1);
          }
          33% {
            opacity: 1;
            transform: scale(1);
          }
          41% {
            opacity: 0;
            transform: scale(1.05);
          }
          100% {
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-crossfade {
            animation: none;
          }
          .hero-crossfade:first-child {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
