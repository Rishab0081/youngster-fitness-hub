"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { branches } from "@/data/site";
import { scaleIn, staggerContainer, viewport } from "@/lib/animations";

export function BranchesSection() {
  return (
    <section id="branches" className="relative overflow-hidden bg-[#07080b] section-padding">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-300/42 to-transparent"
      />
      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Branches"
          title="Two premium locations. One focused training standard."
          description="Visit the branch closest to you and start with a membership that matches your goals."
        />

        <motion.div
          className="grid gap-6 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {branches.map((branch) => (
            <motion.article
              key={branch.name}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.045] shadow-glass backdrop-blur-xl"
            >
              <div className="relative h-72 overflow-hidden bg-iron-900">
                <iframe
                  title={`${branch.name} map`}
                  src={branch.mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale invert-[0.92] hue-rotate-180"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-iron-950/60 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ember-600 text-white shadow-soft-red">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-black uppercase leading-tight text-white">
                      {branch.name}
                    </h3>
                    <div className="mt-4 space-y-1 text-sm font-semibold leading-6 text-white/60">
                      {branch.address.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={branch.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.055] px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:border-ember-400/50 hover:bg-ember-600"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
