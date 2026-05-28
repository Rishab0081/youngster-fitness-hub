"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/site";
import { fadeUp, viewport } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  const goTo = (direction: "prev" | "next") => {
    setActive((current) => {
      if (direction === "prev") return current === 0 ? testimonials.length - 1 : current - 1;
      return (current + 1) % testimonials.length;
    });
  };

  return (
    <section id="testimonials" className="relative overflow-hidden bg-iron-950 section-padding">
      <div
        aria-hidden="true"
        className="absolute right-10 top-16 h-[32rem] w-[32rem] rounded-full bg-ember-600/12 blur-[120px]"
      />
      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Confidence built one session at a time."
          description="Real members, real consistency, and a gym atmosphere that keeps the standard high."
        />

        <motion.div
          className="mx-auto max-w-5xl overflow-hidden rounded-[38px] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-2xl sm:p-8 lg:p-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
            <div className="relative min-h-[260px] overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-ember-600/22 to-white/[0.045] p-6">
              <Quote className="h-12 w-12 text-ember-300" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/44">
                  Member voice
                </p>
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-gold-300 text-gold-300"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-ember-300 text-ember-300"
                      />
                    ))}
                  </div>
                  <p className="mt-6 text-pretty text-2xl font-bold leading-snug text-white sm:text-3xl">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <div className="mt-8">
                    <h3 className="text-lg font-black uppercase text-white">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-ember-300">
                      {testimonial.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="flex gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-label={`Show testimonial ${index + 1}`}
                      onClick={() => setActive(index)}
                      className={cn(
                        "h-2.5 rounded-full transition-all",
                        active === index ? "w-9 bg-ember-400" : "w-2.5 bg-white/20"
                      )}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() => goTo("prev")}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.055] text-white transition hover:border-ember-400/50 hover:bg-ember-600"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => goTo("next")}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.055] text-white transition hover:border-ember-400/50 hover:bg-ember-600"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
