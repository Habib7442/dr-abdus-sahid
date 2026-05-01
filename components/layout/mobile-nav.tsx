"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/layout/nav-link";
import { navLinks, socialLinks, siteConfig } from "@/lib/constants";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
        >
          {/* Animated hamburger icon */}
          <div className="flex flex-col items-center justify-center gap-[5px] w-5">
            <span
              className={`block h-[2px] w-full bg-foreground transition-all duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-foreground transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-foreground transition-all duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </div>
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[85vw] sm:max-w-sm p-0">
        <SheetHeader className="p-6 pb-2 border-b border-border/50">
          <SheetTitle className="font-display text-lg font-semibold text-foreground">
            {siteConfig.name}
          </SheetTitle>
          <p className="eyebrow mt-1">{siteConfig.tagline}</p>
        </SheetHeader>

        {/* Navigation links */}
        <nav className="flex flex-col px-6 pt-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              {...link}
              variant="mobile"
              onClick={() => setOpen(false)}
            />
          ))}
        </nav>

        {/* CTA + Social in footer */}
        <div className="mt-auto p-6 space-y-6">
          {/* Book consultation CTA */}
          <SheetClose asChild>
            <Button
              asChild
              className="w-full h-12 rounded-md bg-primary text-primary-foreground font-medium text-sm btn-press"
            >
              <Link href="/book">Book a Consultation</Link>
            </Button>
          </SheetClose>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-muted hover:bg-accent/20 transition-colors duration-200"
              >
                <Image
                  src={social.icon}
                  alt={social.label}
                  width={18}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity dark:invert"
                />
              </a>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
