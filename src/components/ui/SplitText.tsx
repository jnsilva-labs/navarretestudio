"use client";

/**
 * SplitText
 *
 * GSAP SplitText wrapper for word-by-word or line-by-line text reveal
 * on scroll. Used in the philosophy quote section for that dramatic
 * editorial word-by-word appearance. Each word/line starts at reduced
 * opacity and translates up into place.
 *
 * Respects `prefers-reduced-motion` by showing text immediately.
 *
 * Usage:
 *   <SplitText type="words" stagger={0.04}>
 *     We build to shape light, to define silence.
 *   </SplitText>
 */

import { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SplitType = "words" | "lines" | "chars";

interface SplitTextProps {
  children: ReactNode;
  /** What to split by */
  type?: SplitType;
  /** Stagger delay between each element in seconds */
  stagger?: number;
  /** Animation duration per element */
  duration?: number;
  /** Y offset in pixels for the entrance */
  yOffset?: number;
  /** Starting opacity */
  fromOpacity?: number;
  /** ScrollTrigger start position */
  triggerStart?: string;
  /** Tag to render as */
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "span" | "div" | "blockquote";
  /** Additional CSS classes */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
}

export default function SplitText({
  children,
  type = "words",
  stagger = 0.04,
  duration = 0.8,
  yOffset = 20,
  fromOpacity = 0.1,
  triggerStart = "top 80%",
  as: Tag = "div",
  className = "",
  style = {},
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // Manual text splitting (avoids GSAP SplitText club plugin dependency)
    const textContent = container.textContent || "";
    let elements: HTMLSpanElement[] = [];

    if (type === "words") {
      // Split into words, preserving HTML structure.
      // The regex skips over HTML tags (matched by <[^>]+>) and only
      // wraps sequences of non-whitespace characters that appear
      // outside of tags.
      const html = container.innerHTML;
      const wrapped = html.replace(
        /(<[^>]+>)|(\S+)/g,
        (_match, tag: string | undefined, word: string | undefined) => {
          if (tag) return tag; // pass HTML tags through untouched
          return `<span class="split-word" style="display:inline-block;overflow:hidden"><span class="split-word-inner" style="display:inline-block">${word}</span></span>`;
        }
      );
      container.innerHTML = wrapped;
      elements = Array.from(container.querySelectorAll(".split-word-inner"));
    } else if (type === "chars") {
      const chars = textContent.split("");
      container.innerHTML = "";
      chars.forEach((char) => {
        const span = document.createElement("span");
        span.className = "split-char";
        span.style.display = "inline-block";
        span.textContent = char === " " ? "\u00A0" : char;
        container.appendChild(span);
        if (char !== " ") elements.push(span);
      });
    } else {
      // Lines — wrap each text node line
      // For lines, we keep it simple: wrap the content and let CSS handle it
      const words = textContent.split(/\s+/);
      container.innerHTML = "";
      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.className = "split-word";
        span.style.display = "inline-block";
        span.textContent = word;
        container.appendChild(span);
        if (i < words.length - 1) {
          container.appendChild(document.createTextNode(" "));
        }
        elements.push(span);
      });
    }

    // Set initial state
    gsap.set(elements, {
      opacity: fromOpacity,
      y: yOffset,
    });

    // Animate on scroll
    const animation = gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start: triggerStart,
        once: true,
      },
    });

    return () => {
      animation.kill();
      // Restore original content
      container.textContent = textContent;
    };
  }, [type, stagger, duration, yOffset, fromOpacity, triggerStart]);

  return (
    <div ref={containerRef} className={className} style={style} role={Tag === "blockquote" ? "blockquote" : undefined}>
      {children}
    </div>
  );
}
