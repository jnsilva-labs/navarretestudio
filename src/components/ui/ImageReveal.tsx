"use client";

/**
 * ImageReveal
 *
 * GSAP-powered clip-path reveal that "unveils" an image like a curtain
 * lifting from the bottom. Wraps next/image and triggers on scroll via
 * GSAP ScrollTrigger. The image starts fully clipped and smoothly
 * reveals as the user scrolls into the viewport.
 *
 * Respects `prefers-reduced-motion` by showing the image immediately.
 *
 * Usage:
 *   <ImageReveal
 *     src="/images/project-hero.jpg"
 *     alt="Villa Casa exterior"
 *     width={1920}
 *     height={1200}
 *   />
 */

import { useRef, useEffect } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ImageRevealProps extends Omit<ImageProps, "ref"> {
  /** Duration of the clip-path reveal in seconds */
  duration?: number;
  /** Direction the curtain lifts from */
  direction?: "bottom" | "top" | "left" | "right";
  /** Delay before reveal starts */
  delay?: number;
  /** Scale effect: image starts slightly zoomed and settles */
  scaleFrom?: number;
  /** Additional classes on the outer wrapper */
  wrapperClassName?: string;
  /** Aspect ratio for the container, e.g. "16/10" */
  aspectRatio?: string;
  /** ScrollTrigger start position */
  triggerStart?: string;
}

function getClipPath(direction: string, revealed: boolean): string {
  if (revealed) return "inset(0% 0% 0% 0%)";

  switch (direction) {
    case "bottom":
      return "inset(0% 0% 100% 0%)";
    case "top":
      return "inset(100% 0% 0% 0%)";
    case "left":
      return "inset(0% 100% 0% 0%)";
    case "right":
      return "inset(0% 0% 0% 100%)";
    default:
      return "inset(0% 0% 100% 0%)";
  }
}

export default function ImageReveal({
  duration = 1.4,
  direction = "bottom",
  delay = 0,
  scaleFrom = 1.15,
  wrapperClassName = "",
  aspectRatio,
  triggerStart = "top 85%",
  className = "",
  style,
  ...imageProps
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const imageEl = imageRef.current;
    if (!wrapper || !imageEl) return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(wrapper, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(imageEl, { scale: 1 });
      return;
    }

    // Set initial state
    gsap.set(wrapper, { clipPath: getClipPath(direction, false) });
    gsap.set(imageEl, { scale: scaleFrom });

    // Animate on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: triggerStart,
        once: true,
      },
    });

    tl.to(wrapper, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration,
      delay,
      ease: "power3.inOut",
    }).to(
      imageEl,
      {
        scale: 1,
        duration: duration * 1.2,
        ease: "power3.out",
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [direction, duration, delay, scaleFrom, triggerStart]);

  const wrapperStyle: React.CSSProperties = {
    position: "relative",
    overflow: "hidden",
    ...(aspectRatio ? { aspectRatio } : {}),
  };

  return (
    <div
      ref={wrapperRef}
      className={wrapperClassName}
      style={wrapperStyle}
    >
      <div ref={imageRef} className="w-full h-full">
        <Image
          className={`w-full h-full object-cover ${className}`}
          style={style}
          {...imageProps}
        />
      </div>
    </div>
  );
}
