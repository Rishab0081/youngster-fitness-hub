"use client";

import { motion } from "framer-motion";
import { Calculator, Gauge, HeartPulse } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer, viewport } from "@/lib/animations";
import { getBmiCategory, getBmiTone } from "@/lib/utils";

export function BmiCalculator() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");

  const bmi = useMemo(() => {
    const weightValue = Number(weight);
    const heightValue = Number(height) / 100;
    if (!weightValue || !heightValue) return 0;
    return weightValue / (heightValue * heightValue);
  }, [height, weight]);

  const roundedBmi = bmi ? Number(bmi.toFixed(1)) : 0;
  const category = getBmiCategory(roundedBmi);
  const tone = getBmiTone(category);
  const meterWidth = Math.min(Math.max((roundedBmi / 40) * 100, 4), 100);

  return (
    <section className="relative overflow-hidden bg-iron-950 section-padding">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[30rem] w-[30rem] rounded-full bg-gold-300/10 blur-[120px]"
      />
      <div className="container-premium relative">
        <SectionHeading
          eyebrow="BMI Calculator"
          title="Know your starting point."
          description="Use this quick calculator as a directional wellness check before choosing a training path."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember-600 text-white shadow-soft-red">
                <Calculator className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/42">
                  Enter details
                </p>
                <h3 className="mt-1 text-2xl font-black uppercase text-white">
                  Body Mass Index
                </h3>
              </div>
            </div>

            <motion.div
              className="mt-8 grid gap-5 sm:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <motion.label variants={fadeUp} className="block">
                <span className="text-sm font-bold text-white/70">Weight (kg)</span>
                <input
                  type="number"
                  min="1"
                  inputMode="decimal"
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  className="mt-3 h-14 w-full rounded-2xl border border-white/12 bg-iron-950/72 px-4 text-lg font-bold text-white outline-none transition placeholder:text-white/25 focus:border-ember-400/70 focus:ring-4 focus:ring-ember-500/15"
                />
              </motion.label>
              <motion.label variants={fadeUp} className="block">
                <span className="text-sm font-bold text-white/70">Height (cm)</span>
                <input
                  type="number"
                  min="1"
                  inputMode="decimal"
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                  className="mt-3 h-14 w-full rounded-2xl border border-white/12 bg-iron-950/72 px-4 text-lg font-bold text-white outline-none transition placeholder:text-white/25 focus:border-ember-400/70 focus:ring-4 focus:ring-ember-500/15"
                />
              </motion.label>
            </motion.div>

            <p className="mt-6 text-sm leading-6 text-white/48">
              BMI is a general indicator and does not replace professional medical advice.
              Training, strength, body composition, sleep, and nutrition all matter.
            </p>
          </motion.div>

          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden rounded-[34px] border border-ember-400/22 bg-gradient-to-br from-ember-600/18 via-white/[0.055] to-white/[0.035] p-6 shadow-soft-red backdrop-blur-xl sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-ember-500/24 blur-[80px]"
            />
            <div className="relative flex flex-col justify-between gap-10 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember-200">
                  Your result
                </p>
                <motion.p
                  key={roundedBmi}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="mt-5 font-display text-7xl font-black leading-none text-white sm:text-8xl"
                >
                  {roundedBmi || "--"}
                </motion.p>
                <p className={`mt-4 text-2xl font-black uppercase ${tone}`}>
                  {category || "Enter values"}
                </p>
              </div>

              <div className="relative grid h-44 w-44 shrink-0 place-items-center rounded-full border border-white/14 bg-iron-950/58">
                <motion.div
                  className="absolute inset-4 rounded-full border border-dashed border-ember-300/45"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                />
                <HeartPulse className="relative h-16 w-16 text-ember-300" />
              </div>
            </div>

            <div className="relative mt-10">
              <div className="flex items-center gap-2 text-sm font-bold text-white/62">
                <Gauge className="h-4 w-4 text-ember-300" />
                Health range meter
              </div>
              <div className="mt-4 h-4 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-gold-300 to-ember-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${meterWidth}%` }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-3 grid grid-cols-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white/42">
                <span>Low</span>
                <span>Healthy</span>
                <span>High</span>
                <span className="text-right">Risk</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
