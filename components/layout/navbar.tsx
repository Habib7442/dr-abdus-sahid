"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/layout/nav-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navLinks, siteConfig } from "@/lib/constants";

import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[var(--z-sticky)]",
        "transition-all duration-200 ease-[var(--ease-default)]",
        scrolled
          ? "h-16 bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
          : "h-20 bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl h-full flex items-center justify-between container-px">
        {/* ── Logo / Wordmark ── */}
        <Link
          href="/"
          className="flex flex-col leading-none shrink-0"
          aria-label={`${siteConfig.name} — Home`}
        >
          <span className="font-display text-xl font-semibold tracking-tight text-foreground lg:text-2xl">
            {siteConfig.name}
          </span>
          <span className="hidden sm:block text-[10px] font-sans font-medium uppercase tracking-[0.15em] text-accent mt-0.5">
            {siteConfig.tagline}
          </span>
        </Link>

        {/* ── Desktop Navigation ── */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} variant="desktop" />
          ))}
        </nav>

        {/* ── Right Section: CTA + Toggle ── */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {/* Desktop CTA */}
          <Button
            asChild
            className="hidden lg:inline-flex h-10 px-5 rounded-md bg-primary text-primary-foreground font-medium text-sm btn-press"
          >
            <Link href="/book">Book Consultation</Link>
          </Button>

          {/* Mobile hamburger */}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
