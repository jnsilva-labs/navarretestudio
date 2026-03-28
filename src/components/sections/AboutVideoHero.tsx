"use client";

/**
 * AboutVideoHero
 *
 * Experience video hero for the About page.
 * Autoplay, muted, loop with responsive desktop/mobile sources.
 * Same programmatic .play() pattern as VideoHero.
 * Reduced-motion: static poster fallback.
 */

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function AboutVideoHero() {
  const reducedMotion = useReducedMotion();
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const src =
      window.innerWidth <= 768
        ? "/videos/experience-mobile.mp4"
        : "/videos/experience-desktop.mp4";

    video.src = src;
    video.load();

    const handleLoaded = () => {
      setVideoLoaded(true);
      video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", handleLoaded, { once: true });
    return () => video.removeEventListener("loadeddata", handleLoaded);
  }, [reducedMotion]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      className="relative flex items-end overflow-hidden"
      style={{
        height: "70vh",
        minHeight: "500px",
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
            poster="/videos/experience-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: "brightness(0.5) contrast(1.1)",
              opacity: videoLoaded ? 1 : 0,
              transition: "opacity 1.5s ease",
            }}
          >
          </video>

          <Image
            src="/videos/experience-poster.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              filter: "brightness(0.5) contrast(1.1)",
              opacity: videoLoaded ? 0 : 1,
              transition: "opacity 1.5s ease",
            }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 z-[1]">
          <Image
            src="/videos/experience-poster.jpg"
            alt="The Navarrete Studio experience"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              filter: "brightness(0.5) contrast(1.1)",
            }}
          />
        </div>
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,15,15,0) 30%, rgba(15,15,15,0.9) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Audio toggle */}
      {!reducedMotion && videoLoaded && (
        <button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="absolute z-20 flex items-center gap-2 transition-opacity duration-300 hover:opacity-100"
          style={{
            bottom: "clamp(1rem, 4vw, 4vw)",
            right: "clamp(1.25rem, 4vw, 4vw)",
            opacity: 0.6,
            background: "rgba(15, 15, 15, 0.5)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(200, 169, 126, 0.3)",
            borderRadius: "2px",
            padding: "0.5rem 0.75rem",
            cursor: "pointer",
            color: "var(--accent)",
            fontSize: "0.7rem",
            fontFamily: "'Inter', sans-serif",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            fontWeight: 500,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isMuted ? (
              <>
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </>
            ) : (
              <>
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </>
            )}
          </svg>
          {isMuted ? "Sound" : "Mute"}
        </button>
      )}

      {/* Hero content */}
      <div
        className="relative z-10 w-full"
        style={{ padding: "4vw", maxWidth: "1800px", margin: "0 auto" }}
      >
        <p
          className="text-caption mb-4"
          style={{ color: "rgba(245, 245, 243, 0.5)" }}
        >
          03 / Studio
        </p>
        <h1
          className="font-display uppercase text-text-light"
          style={{
            fontWeight: 700,
            lineHeight: 0.9,
            fontSize: "clamp(3rem, 8vw, 7rem)",
            letterSpacing: "-0.02em",
          }}
        >
          About
        </h1>
      </div>
    </section>
  );
}
