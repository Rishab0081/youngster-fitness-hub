"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Clock, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutImages, services } from "@/data/site";
import { scaleIn, slideFromLeft, slideFromRight, staggerContainer, viewport } from "@/lib/animations";

const highlightPoints = [
  "Structured strength and conditioning paths",
  "Dedicated zones for gym, cardio and crossfit",
  "Coaches focused on real progression and technique",
  "Affordable plans with premium floor experience"
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-iron-950 section-padding">
      <div
        aria-hidden="true"
        className="absolute right-0 top-20 h-[28rem] w-[28rem] rounded-full bg-ember-700/14 blur-[120px]"
      />
      <div className="container-premium">
        <SectionHeading
          eyebrow="About the hub"
          title="A transformation floor built around real consistency."
          description="Youngster Fitness Hub combines focused programming, disciplined coaching, and a gym atmosphere that pushes members toward visible change."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="relative h-[22rem] overflow-hidden rounded-[30px] border border-white/10 sm:h-[31rem] sm:row-span-2">
              <Image
                src={aboutImages[0]}
                alt="Youngster Fitness Hub training session"
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/66 via-transparent to-black/10" />
            </div>
            <div className="relative h-[15rem] overflow-hidden rounded-[28px] border border-white/10 sm:h-[15rem]">
              <Image
                src={aboutImages[1]}
                alt="Gym floor and equipment visual"
                fill
                sizes="(min-width: 1024px) 16vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/56 via-transparent to-transparent" />
            </div>
            <div className="relative h-[15rem] overflow-hidden rounded-[28px] border border-white/10 sm:h-[15rem]">
              <Image
                src={aboutImages[2]}
                alt="Youngster Fitness Hub active workout zone"
                fill
                sizes="(min-width: 1024px) 16vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/56 via-transparent to-transparent" />
            </div>

            <div className="col-span-full grid gap-3 sm:grid-cols-3">
              {[
                { icon: Trophy, label: "Result-first" },
                { icon: Clock, label: "Daily discipline" },
                { icon: BadgeCheck, label: "Coach guided" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.045] p-4 backdrop-blur-xl"
                  >
                    <Icon className="h-5 w-5 text-ember-300" />
                    <p className="mt-3 text-xs font-black uppercase tracking-[0.16em] text-white">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={slideFromRight} initial="hidden" whileInView="visible" viewport={viewport}>
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-ember-300">
              Premium programming
            </p>
            <h3 className="mt-4 text-balance font-display text-4xl font-black uppercase leading-[0.98] text-white sm:text-5xl">
              More than equipment. A complete transformation system.
            </h3>
            <p className="mt-6 text-base leading-8 text-white/68 sm:text-lg">
              Every member gets an environment built around intensity, accountability and repeatable
              progress. From first-time lifters to athletes, the experience feels focused and
              elevated.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlightPoints.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ember-600/18 text-ember-300">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-semibold leading-6 text-white/74">{item}</p>
                </div>
              ))}
            </div>
            <motion.a
              href="#pricing"
              className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.055] px-6 py-3 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:border-ember-400/60 hover:bg-ember-600"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              View Memberships
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.015 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-xl"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember-600/0 blur-3xl transition duration-500 group-hover:bg-ember-600/28"
                />
                <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-ember-400/30 bg-ember-600/12 text-ember-300 transition group-hover:scale-105 group-hover:bg-ember-600 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="relative mt-6 text-xl font-black uppercase text-white">
                  {service.title}
                </h3>
                <p className="relative mt-3 text-sm leading-7 text-white/58">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
