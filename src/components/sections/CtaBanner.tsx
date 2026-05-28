"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Dumbbell } from "lucide-react";
import { useRef } from "react";
import { fadeUp, viewport } from "@/lib/animations";

export function CtaBanner() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="relative overflow-hidden bg-iron-950 py-14">
      <div className="container-premium">
        <motion.div
          ref={ref}
          className="relative overflow-hidden rounded-[38px] border border-ember-400/24 bg-gradient-to-br from-ember-700/42 via-iron-950 to-gold-300/12 p-7 shadow-soft-red sm:p-10 lg:p-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div
            aria-hidden="true"
            className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-ember-400/24 blur-[90px]"
            style={{ y }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-white text-ember-700">
                <Dumbbell className="h-7 w-7" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-ember-100">
                Membership CTA
              </p>
              <h2 className="mt-3 max-w-3xl text-balance font-display text-4xl font-black uppercase leading-[0.95] text-white sm:text-5xl">
                Start today. Build the version of you that refuses to quit.
              </h2>
            </div>
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-ember-700 transition hover:bg-ember-100"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Claim Membership
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
