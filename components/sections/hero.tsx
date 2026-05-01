"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { credentials } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center overflow-hidden"
    >
      {/* ── Background subtle texture ── */}
      <div className="absolute inset-0 bg-background" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20200%20200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22f%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.65%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23f)%22%2F%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="relative mx-auto max-w-7xl w-full container-px">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-28 pb-16 lg:pt-32 lg:pb-24">
          {/* ── Text Column ── */}
          <div className="order-2 lg:order-1 flex flex-col space-y-6 lg:space-y-8 text-center lg:text-left">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="eyebrow lg:hidden"
            >
              Classical Homeopathy · Silchar, Assam
            </motion.p>

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display font-light leading-[1.08] tracking-tight text-foreground"
              style={{ fontSize: "var(--text-7xl)", letterSpacing: "-0.025em" }}
            >
              Classical homeopathy.{" "}
              <span className="text-primary">Eleven years.</span>{" "}
              <span className="block mt-1 lg:mt-2">
                One unhurried consultation at a time.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-body-lg text-muted-foreground max-w-xl mx-auto lg:mx-0"
            >
              Dr. Abdus Sahid practises constitutional homeopathy at Niramoy
              Health Care — listening for the patient behind the symptoms across
              paediatric, auto-immune, and women&apos;s health cases.
            </motion.p>

            {/* CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 lg:justify-start justify-center"
            >
              <Button
                asChild
                className="h-12 px-8 rounded-md bg-primary text-primary-foreground text-sm font-medium btn-press shadow-md"
              >
                <Link href="/book">Book a Consultation</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 px-8 rounded-md text-sm font-medium btn-press border-border hover:border-primary/30 hover:bg-primary/5"
              >
                <Link href="/case-studies">Read Recent Cases</Link>
              </Button>
            </motion.div>
          </div>

          {/* ── Image Column ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] h-[340px] sm:w-[320px] sm:h-[400px] md:w-[380px] md:h-[480px] lg:w-[460px] lg:h-[620px] xl:w-[500px] xl:h-[680px]">
              {/* Decorative frame */}
              <div
                className="absolute -inset-4 rounded-2xl border border-accent/20 bg-accent/5"
                aria-hidden="true"
              />
              <div
                className="absolute -top-2 -left-2 w-12 h-12 border-t-2 border-l-2 border-accent rounded-tl-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-2 -right-2 w-12 h-12 border-b-2 border-r-2 border-accent rounded-br-2xl"
                aria-hidden="true"
              />

              {/* Portrait */}
              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl bg-muted">
                {/* Light theme image */}
                <Image
                  src="/assets/dr_abdus_light.png"
                  alt="Dr. Abdus Sahid — Homeopathic Physician"
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, (max-width: 1024px) 380px, 480px"
                  className="object-cover object-top block dark:hidden"
                />
                {/* Dark theme image */}
                <Image
                  src="/assets/dr_abdus_dark.png"
                  alt="Dr. Abdus Sahid — Homeopathic Physician"
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, (max-width: 1024px) 380px, 480px"
                  className="object-cover object-top hidden dark:block"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Credential Strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative pb-8 lg:pb-12"
        >
          <div className="w-full h-px bg-border mb-6 lg:mb-8" aria-hidden="true" />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8 lg:gap-x-10">
            {credentials.map((cred, i) => (
              <div key={cred} className="flex items-center gap-x-6 sm:gap-x-8 lg:gap-x-10">
                <span className="text-sm sm:text-base font-medium text-muted-foreground tracking-wide whitespace-nowrap">
                  {cred}
                </span>
                {i < credentials.length - 1 && (
                  <span
                    className="hidden sm:inline-block w-1 h-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-2 mt-12 lg:mt-16 pb-6"
        >
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-muted-foreground/80">
            Scroll
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-muted-foreground/50"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
