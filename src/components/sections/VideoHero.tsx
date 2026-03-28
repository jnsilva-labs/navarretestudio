"use client";

/**
 * VideoHero
 *
 * Full-viewport drone video hero with:
 * 1. Looping background video (desktop/mobile variants)
 * 2. SVG blueprint overlay layer (HeroBlueprintOverlay, mix-blend-mode: screen)
 * 3. Gradient overlay from transparent top to dark bottom
 * 4. Massive "NAVARRETE STUDIO" in Syne
 * 5. Meta bar: "Architecture & Design" left, "Scroll to explore" right
 * 6. Reduced-motion: static poster fallback
 */

import { Suspense, lazy, useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BlueprintOverlay = lazy(() => import("./HeroBlueprintOverlay"));

export default function VideoHero() {
  const reducedMotion = useReducedMotion();
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const src =
      window.innerWidth <= 768
        ? "/videos/hero-mobile.mp4"
        : "/videos/hero-desktop.mp4";

    video.src = src;
    video.load();

    const handleLoaded = () => {
      setVideoLoaded(true);
      video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", handleLoaded, { once: true });
    return () => video.removeEventListener("loadeddata", handleLoaded);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden flex items-end"
      style={{
        height: "100dvh",
        backgroundColor: "var(--bg-dark)",
      }}
    >
      {!reducedMotion ? (
        <div className="absolute inset-0 z-[1]">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="/videos/hero-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: "brightness(0.55) contrast(1.1)",
              opacity: videoLoaded ? 1 : 0,
              transition: "opacity 1.5s ease",
            }}
          >
          </video>

          <Image
            src="/videos/hero-poster.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              filter: "brightness(0.55) contrast(1.1)",
              opacity: videoLoaded ? 0 : 1,
              transition: "opacity 1.5s ease",
            }}
          />
        </div>
      ) : (
        /* Static poster for reduced motion */
        <div className="absolute inset-0 z-[1]">
          <Image
            src="/videos/hero-poster.jpg"
            alt="Aerial view of architectural residence"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              filter: "brightness(0.55) contrast(1.1)",
            }}
          />
        </div>
      )}

      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, transparent 30%, rgba(15,15,15,0.3) 60%, rgba(15,15,15,0.7) 100%)",
        }}
      />

      {/* Blueprint overlay layer */}
      {!reducedMotion && (
        <div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{ mixBlendMode: "screen" }}
        >
          <Suspense fallback={null}>
            <BlueprintOverlay videoLoaded={videoLoaded} />
          </Suspense>
        </div>
      )}

      {/* Hero content */}
      <div
        className="relative z-10 w-full flex flex-col gap-[2vh]"
        style={{
          padding: "clamp(1rem, 4vw, 4vw)",
          paddingLeft: "clamp(1.25rem, 4vw, 4vw)",
          paddingRight: "clamp(1.25rem, 4vw, 4vw)",
          color: "var(--text-light)",
        }}
      >
        <h1
          className="font-display uppercase hero-title-enter hero-title-bleed"
          style={{
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            fontSize: "clamp(2.8rem, 11vw, 10rem)",
          }}
        >
          Navarrete
          <br />
          Studio
        </h1>

        {/* Meta bar at bottom */}
        <div
          className="flex justify-between items-end w-full hero-meta-enter"
          style={{
            borderTop: "1px solid rgba(245, 245, 243, 0.2)",
            paddingTop: "1.5rem",
            marginTop: "2rem",
          }}
        >
          <p className="text-caption font-medium" style={{ color: "var(--accent)" }}>
            Architecture &amp; Design
          </p>
          <p
            className="text-caption font-medium hidden sm:flex items-center gap-2"
            style={{ color: "var(--accent)" }}
          >
            Scroll to explore
            <span className="inline-block hero-scroll-arrow" aria-hidden="true">
              &darr;
            </span>
          </p>
        </div>
      </div>

      {/* Entrance animations */}
      <style jsx>{`
        .hero-title-bleed {
          background: linear-gradient(
            135deg,
            #F5F0E8 0%,
            #C8A97E 25%,
            #E8D5B8 50%,
            #C8A97E 75%,
            #F5F0E8 100%
          );
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        @keyframes titleShimmer {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .hero-title-enter.hero-title-bleed {
          animation:
            heroTitleIn 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both,
            titleShimmer 8s ease-in-out 1.7s infinite;
        }

        .hero-meta-enter {
          animation: heroMetaIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;
        }

        .hero-scroll-arrow {
          animation: scrollBounce 2s ease-in-out 2s infinite;
        }

        @keyframes heroTitleIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroMetaIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scrollBounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(4px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-title-enter,
          .hero-meta-enter {
            animation: none;
          }
          .hero-scroll-arrow {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
