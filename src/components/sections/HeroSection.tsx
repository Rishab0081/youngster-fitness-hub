"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { useRef } from "react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { heroImages, heroStats } from "@/data/site";
import { fadeUp, staggerContainer } from "@/lib/animations";

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${6 + ((index * 13) % 86)}%`,
  top: `${10 + ((index * 17) % 78)}%`,
  delay: index * 0.14,
  duration: 4.2 + (index % 6)
}));

export function HeroSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.2]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 sm:pt-32"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        style={{ y: imageY, scale: imageScale }}
      >
        <Image
          src={heroImages.background}
          alt="Youngster Fitness Hub premium training floor"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-iron-950/58" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_14%_16%,rgba(200,16,32,0.5),transparent_36%),radial-gradient(circle_at_92%_20%,rgba(230,15,23,0.24),transparent_28%),linear-gradient(90deg,rgba(3,5,7,0.96)_0%,rgba(3,5,7,0.64)_42%,rgba(3,5,7,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-carbon-grid bg-[length:68px_68px] opacity-[0.18]"
      />

      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute left-[8%] top-[18%] h-80 w-80 rounded-full bg-ember-500/20 blur-[110px]"
          animate={{ scale: [1, 1.14, 1], opacity: [0.36, 0.68, 0.36] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[14%] right-[10%] h-96 w-96 rounded-full bg-gold-300/12 blur-[120px]"
          animate={{ y: [0, -32, 0], opacity: [0.2, 0.36, 0.2] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-ember-200/80 shadow-[0_0_20px_rgba(255,77,77,0.95)]"
            style={{ left: particle.left, top: particle.top }}
            animate={{ y: [0, -26, 0], opacity: [0.16, 0.86, 0.16] }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container-premium relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="min-w-0 max-w-3xl"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-white/76 backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-ember-300" />
            Premium fitness club
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[2.45rem] font-black uppercase leading-[0.88] text-white min-[380px]:text-[2.8rem] sm:text-[4.55rem] lg:text-[5.2rem]"
          >
            <span className="block">Transform Your Body.</span>
            <span className="block">Build Your Confidence.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-base leading-8 text-white/74 sm:text-xl"
          >
            Premium fitness, cardio, crossfit and transformation programs at Youngster Fitness Hub.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <motion.a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ember-600 px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-white shadow-soft-red transition hover:bg-ember-500 sm:w-auto"
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
            >
              Join Now
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/16 bg-white/[0.06] px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:border-ember-300/60 hover:bg-white/[0.1] sm:w-auto"
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
            >
              Explore Plans
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-black/35 p-5 backdrop-blur-xl"
              >
                <p className="font-display text-3xl font-black text-white sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-white/52">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 42, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
          className="hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-[34px] border border-white/14 bg-black/30 p-5 shadow-glass backdrop-blur-2xl">
            <div className="relative h-[24rem] overflow-hidden rounded-[26px]">
              <Image
                src={heroImages.showcase}
                alt="Youngster Fitness Hub hero showcase"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-black/45 px-4 py-3 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/62">
                  Youngster visual reel
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Real gym environment</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {heroImages.reel.map((image, index) => (
                <div key={image} className="group relative h-24 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={image}
                    alt={`Youngster Fitness Hub reel image ${index + 1}`}
                    fill
                    sizes="180px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/5" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#gallery"
        aria-label="Scroll to gallery section"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 sm:flex"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.34em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.45, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
