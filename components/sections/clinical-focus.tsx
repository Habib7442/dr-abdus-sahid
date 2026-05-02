"use client";

import { motion } from "motion/react";
import { PlusIcon } from "@phosphor-icons/react";

const focusAreas = [
  {
    id: "01",
    title: "Paediatric Care",
    description:
      "Gentle, non-invasive constitutional support for children. Addressing chronic respiratory issues, skin conditions, and developmental health with a focus on long-term immunity.",
  },
  {
    id: "02",
    title: "Auto-immune Support",
    description:
      "Specialized homeopathic management for complex immune responses. We look for the constitutional trigger to help the body find its natural balance in chronic cases.",
  },
  {
    id: "03",
    title: "Women's Health",
    description:
      "Holistic care for hormonal transitions and chronic conditions. Providing individualized treatment for PCOD, thyroid imbalances, and recurring health concerns.",
  },
];

export function ClinicalFocus() {
  return (
    <section id="expertise" className="relative py-24 lg:py-32 bg-background">
      <div className="relative mx-auto max-w-7xl container-px">
        {/* ── Section Header ── */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4"
          >
            Specialized Care
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-foreground leading-[1.1]"
          >
            Clinical focus areas refined over a{" "}
            <span className="italic text-primary">decade of practice.</span>
          </motion.h2>
        </div>

        {/* ── Expertise Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative p-8 lg:p-10 rounded-2xl border border-border/60 bg-card hover:bg-accent/[0.03] hover:border-primary/20 transition-all duration-500"
            >
              {/* Number/ID */}
              <div className="mb-8 flex items-start justify-between">
                <span className="font-display text-3xl italic text-accent/40 group-hover:text-primary/60 transition-colors duration-500">
                  {area.id}
                </span>
                <PlusIcon
                  size={24}
                  className="text-border group-hover:text-primary group-hover:rotate-90 transition-all duration-500"
                />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl lg:text-3xl font-medium tracking-tight text-foreground">
                  {area.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </div>

              {/* Interactive bottom bar */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-primary/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* ── Bottom Quote (Editorial touch) ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 lg:mt-32 text-center"
        >
          <p className="text-sm font-sans font-medium uppercase tracking-[0.25em] text-muted-foreground/60 max-w-2xl mx-auto leading-loose">
            &ldquo;In homeopathy, we do not treat the disease; we treat the person who has the disease.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
