"use client";

/**
 * Navigation
 *
 * Fixed top bar that transitions from transparent (over the hero) to
 * solid bg-light on scroll. Uses mix-blend-mode: difference over dark
 * sections so text remains legible against any background.
 *
 * Desktop: Logo "NAVARRETE" left in Syne 800, nav links right with
 * underline-slides-from-left hover animation.
 *
 * Mobile: Hamburger icon that opens a full-screen overlay with
 * centered links and staggered entrance animation.
 */

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const SCROLL_THRESHOLD = 80;

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    // Check initial state
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    () => {
      setMobileOpen(false);
    },
    []
  );

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-50 transition-all duration-700"
        style={{
          padding: "clamp(0.75rem, 2vw, 2vw) clamp(1rem, 4vw, 4vw)",
          ...(scrolled
            ? {
                backgroundColor: "rgba(245, 240, 232, 0.95)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                mixBlendMode: "normal",
                borderBottom: "1px solid rgba(200, 169, 126, 0.1)",
              }
            : {
                backgroundColor: "transparent",
                mixBlendMode: "difference" as const,
              }),
        }}
      >
        <nav
          className="flex justify-between items-center w-full"
          style={{ maxWidth: "1800px", margin: "0 auto" }}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-[1.25rem] font-extrabold tracking-[0.05em] uppercase no-underline"
            style={{
              color: scrolled ? "var(--text-main)" : "var(--text-light)",
              transition: "color 0.5s var(--ease-slow)",
              pointerEvents: "auto",
            }}
          >
            NAVARRETE
          </Link>

          {/* Desktop links */}
          <div
            className="hidden md:flex items-center"
            style={{
              gap: "3vw",
              pointerEvents: "auto",
            }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="group relative text-nav no-underline"
                style={{
                  color: scrolled ? "var(--text-main)" : "var(--text-light)",
                  transition: "color 0.3s ease",
                }}
              >
                {link.label}
                {/* Underline slides from left on hover */}
                <span
                  className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-300 ease-out"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-[7px]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{ pointerEvents: "auto" }}
          >
            <span
              className="block w-7 h-px transition-all duration-300 origin-center"
              style={{
                backgroundColor: scrolled ? "var(--text-main)" : "var(--text-light)",
                transform: mobileOpen
                  ? "translateY(8px) rotate(45deg)"
                  : "none",
              }}
            />
            <span
              className="block w-7 h-px transition-all duration-300"
              style={{
                backgroundColor: scrolled ? "var(--text-main)" : "var(--text-light)",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-7 h-px transition-all duration-300 origin-center"
              style={{
                backgroundColor: scrolled ? "var(--text-main)" : "var(--text-light)",
                transform: mobileOpen
                  ? "translateY(-8px) rotate(-45deg)"
                  : "none",
              }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden"
        style={{
          backgroundColor: "var(--bg-dark)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          visibility: mobileOpen ? "visible" : "hidden",
        }}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="font-display text-[clamp(2rem,6vw,3.5rem)] font-bold uppercase tracking-tight no-underline transition-all duration-500"
              style={{
                color: "var(--text-light)",
                transform: mobileOpen
                  ? "translateY(0)"
                  : "translateY(30px)",
                opacity: mobileOpen ? 1 : 0,
                transitionDelay: mobileOpen ? `${i * 0.08 + 0.15}s` : "0s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile footer info */}
        <div
          className="absolute bottom-[4vh] text-center transition-all duration-500"
          style={{
            opacity: mobileOpen ? 1 : 0,
            transitionDelay: mobileOpen ? "0.5s" : "0s",
          }}
        >
          <p className="text-caption text-text-muted">
            Architecture & Design
          </p>
        </div>
      </div>
    </>
  );
}
