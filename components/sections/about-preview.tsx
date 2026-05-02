"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";

export function AboutPreview() {
  return (
    <section id="about-preview" className="relative py-24 lg:py-32 overflow-hidden bg-accent/5">
      <div className="relative mx-auto max-w-7xl container-px">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* ── Image Side ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              {/* Using a placeholder for now, but keeping the frame premium */}
              <div className="absolute inset-0 bg-muted flex items-center justify-center">
                 <Image
                  src="/assets/dr_abdus_light.png" // Re-using for consistency, or we can use an abstract shot later
                  alt="Dr. Abdus Sahid in consultation"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-8 rounded-xl shadow-xl hidden sm:block">
              <span className="block font-display text-4xl font-semibold leading-none mb-1">11+</span>
              <span className="block text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-80">
                Years of Clinical Practice
              </span>
            </div>
          </motion.div>

          {/* ── Text Side ── */}
          <div className="flex flex-col space-y-8 lg:space-y-10">
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="eyebrow"
              >
                The Physician
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl font-light tracking-tight text-foreground leading-[1.1]"
              >
                Beyond symptoms,{" "}
                <span className="italic">understanding the individual.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                Dr. Abdus Sahid (BHMS, MD Hom.) believes that healing is a collaborative journey. Based at Niramoy Health Care in Silchar, his practice is rooted in the classical Hahnemannian tradition, where every prescription is as unique as the patient&apos;s fingerprint.
              </motion.p>
            </div>

            {/* Stats/Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-8 border-y border-border/60 py-8"
            >
              <div>
                <span className="block font-display text-2xl font-medium text-foreground">BHMS, MD (Hom.)</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Credentials</span>
              </div>
              <div>
                <span className="block font-display text-2xl font-medium text-foreground">5 Languages</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Patient Communication</span>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary hover:gap-5 transition-all group"
              >
                Meet the Doctor
                <ArrowRight size={20} className="transition-transform" />
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
