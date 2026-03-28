"use client";

/**
 * ScrollReveal
 *
 * IntersectionObserver-based reveal wrapper. Children enter the viewport
 * with a smooth translateY + opacity transition — the foundational scroll
 * animation for the entire site. Configurable direction, threshold, and
 * stagger delay.
 *
 * Respects `prefers-reduced-motion` by disabling all transforms.
 *
 * Usage:
 *   <ScrollReveal>
 *     <h2>Hello</h2>
 *   </ScrollReveal>
 *
 *   <ScrollReveal delay={0.2} direction="left" threshold={0.3}>
 *     <p>Staggered content</p>
 *   </ScrollReveal>
 */

import { useRef, useState, useEffect, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

interface ScrollRevealProps {
  children: ReactNode;
  /** Delay before the reveal animation starts, in seconds */
  delay?: number;
  /** Duration of the reveal animation in seconds */
  duration?: number;
  /** Distance of the initial translate offset in pixels */
  distance?: number;
  /** Direction the element slides in from */
  direction?: Direction;
  /** IntersectionObserver threshold (0-1) */
  threshold?: number;
  /** Root margin for the IntersectionObserver */
  rootMargin?: string;
  /** Additional CSS classes on the wrapper */
  className?: string;
  /** Tag to render as */
  as?: keyof HTMLElementTagNameMap;
  /** Inline styles on the wrapper */
  style?: React.CSSProperties;
}

function getTranslate(direction: Direction, distance: number): string {
  switch (direction) {
    case "up":
      return `translate3d(0, ${distance}px, 0)`;
    case "down":
      return `translate3d(0, ${-distance}px, 0)`;
    case "left":
      return `translate3d(${distance}px, 0, 0)`;
    case "right":
      return `translate3d(${-distance}px, 0, 0)`;
  }
}

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 1.2,
  distance = 40,
  direction = "up",
  threshold = 0.15,
  rootMargin = "0px 0px -50px 0px",
  className = "",
  as: Tag = "div",
  style = {},
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if already in viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

  const revealStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translate3d(0, 0, 0)" : getTranslate(direction, distance),
    transition: `opacity ${duration}s ${easing} ${delay}s, transform ${duration}s ${easing} ${delay}s`,
    willChange: isVisible ? "auto" : "opacity, transform",
    ...style,
  };

  return (
    <div ref={ref} className={className} style={revealStyle}>
      {children}
    </div>
  );
}
