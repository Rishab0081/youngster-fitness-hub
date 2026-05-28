"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Crown, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { comboPlans, extraServices, gymPlans, type Plan } from "@/data/site";
import { fadeUp, scaleIn, staggerContainer, viewport } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-[#08090d] section-padding">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-ember-700/16 blur-[130px]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-carbon-grid bg-[length:72px_72px] opacity-[0.08]" />

      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Memberships"
          title="Premium plans built around your pace."
          description="Choose focused gym access or unlock the complete training experience with crossfit and cardio included."
        />

        <div className="grid gap-8 xl:grid-cols-2">
          <PricingGroup title="Only Gym" plans={gymPlans} />
          <PricingGroup title="Gym + Crossfit + Cardio" plans={comboPlans} highlighted />
        </div>

        <motion.div
          className="mt-10 rounded-[32px] border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl sm:p-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember-300">
                Add-on services
              </p>
              <h3 className="mt-2 text-2xl font-black uppercase text-white">
                Recovery and personal coaching
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/58">
              Upgrade any membership with targeted coaching, recovery, and wellness services.
            </p>
          </motion.div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {extraServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="rounded-3xl border border-white/10 bg-iron-950/58 p-5 transition hover:border-ember-400/40"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember-600/14 text-ember-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-lg font-black text-white">{service.price}</span>
                  </div>
                  <h4 className="mt-5 text-base font-black uppercase text-white">{service.title}</h4>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingGroup({
  title,
  plans,
  highlighted = false
}: {
  title: string;
  plans: Plan[];
  highlighted?: boolean;
}) {
  return (
    <motion.div
      className={cn(
        "rounded-[34px] border p-4 shadow-glass backdrop-blur-xl sm:p-5",
        highlighted
          ? "border-ember-400/28 bg-ember-600/[0.075]"
          : "border-white/10 bg-white/[0.04]"
      )}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      <motion.div variants={fadeUp} className="mb-5 flex items-center gap-3 px-1">
        <span
          className={cn(
            "grid h-11 w-11 place-items-center rounded-2xl",
            highlighted ? "bg-ember-600 text-white shadow-soft-red" : "bg-white/[0.07] text-ember-300"
          )}
        >
          {highlighted ? <Crown className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/42">
            Membership category
          </p>
          <h3 className="text-2xl font-black uppercase text-white">{title}</h3>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <PlanCard key={`${plan.name}-${plan.duration}`} plan={plan} />
        ))}
      </div>
    </motion.div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ y: -9, scale: 1.018 }}
      className={cn(
        "group relative min-h-[300px] overflow-hidden rounded-[28px] border p-6 transition",
        plan.popular
          ? "border-ember-300/55 bg-gradient-to-b from-ember-600/20 to-white/[0.055] shadow-soft-red"
          : "border-white/10 bg-iron-950/62 hover:border-ember-400/38"
      )}
    >
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-ember-500/0 blur-3xl transition duration-500 group-hover:bg-ember-500/28"
      />
      {plan.popular ? (
        <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-ember-700">
          Most popular
        </div>
      ) : null}

      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-ember-300">
          {plan.duration}
        </p>
        <div className="mt-5 flex items-end gap-2">
          <span className="font-display text-5xl font-black leading-none text-white">
            {plan.price}
          </span>
        </div>
        <p className="mt-3 text-sm font-semibold text-white/52">{plan.note}</p>

        <div className="mt-7 space-y-3">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ember-300" />
              <p className="text-sm leading-6 text-white/66">{feature}</p>
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className={cn(
            "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-black uppercase tracking-[0.16em] transition",
            plan.popular
              ? "bg-white text-ember-700 hover:bg-ember-100"
              : "border border-white/12 bg-white/[0.055] text-white hover:border-ember-400/50 hover:bg-ember-600"
          )}
        >
          Start Plan
        </a>
      </div>
    </motion.article>
  );
}
