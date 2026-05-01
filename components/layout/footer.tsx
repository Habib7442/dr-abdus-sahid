"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig, navLinks, socialLinks } from "@/lib/constants";
import { motion } from "motion/react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background pt-24 pb-12 overflow-hidden border-t border-border/40">
      {/* ── Background subtle texture ── */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20200%20200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22f%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.65%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23f)%22%2F%3E%3C%2Fsvg%3E')]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl container-px">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* ── Brand Column ── */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <Link href="/" className="inline-block group">
                <span className="block font-display text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {siteConfig.name}
                </span>
                <span className="block text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-accent mt-1">
                  Classical Homeopathy
                </span>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Practising unhurried, constitutional homeopathy in Silchar, Assam.
              Focused on the person, not just the symptoms.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center transition-all hover:border-primary hover:bg-primary/5 group"
                  aria-label={social.label}
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={18}
                    height={18}
                    className="opacity-60 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ── Navigation Column ── */}
          <div className="space-y-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Explore
            </h4>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* ── Contact Column ── */}
          <div className="space-y-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Connect
            </h4>
            <div className="flex flex-col space-y-4">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="group flex flex-col"
              >
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                  Phone
                </span>
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {siteConfig.phone}
                </span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="group flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                  Email
                </span>
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {siteConfig.email}
                </span>
              </a>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                  Clinic
                </span>
                <span className="text-sm text-foreground leading-relaxed">
                  {siteConfig.address}
                </span>
              </div>
            </div>
          </div>

          {/* ── Editorial Column ── */}
          <div className="space-y-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Appointment
            </h4>
            <div className="p-5 rounded-xl border border-primary/10 bg-primary/[0.02] space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                &ldquo;Constitutional treatment requires time to understand your unique history. Appointments are highly recommended.&rdquo;
              </p>
              <Link
                href="/book"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors group"
              >
                Book Consultation
                <svg
                  className="ml-2 w-3 h-3 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-muted-foreground tracking-wide order-2 md:order-1">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 order-1 md:order-2">
            <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Silchar, Assam
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
