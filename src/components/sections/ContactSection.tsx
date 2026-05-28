"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand, phoneLinks } from "@/data/site";
import { fadeUp, scaleIn, staggerContainer, viewport } from "@/lib/animations";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#07080b] section-padding">
      <a
        href={brand.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Youngster Fitness Hub on WhatsApp"
        className="fixed bottom-5 right-5 z-[65] grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_18px_45px_rgba(16,185,129,0.42)] transition hover:-translate-y-1 hover:bg-emerald-400"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-ember-600/12 blur-[130px]"
      />
      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Contact"
          title="Ready for your first session?"
          description="Call, WhatsApp, or send a quick enquiry and the team will guide you to the right plan."
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-xl sm:p-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.div variants={fadeUp}>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember-300">
                Direct connect
              </p>
              <h3 className="mt-3 text-3xl font-black uppercase text-white">Speak to the team</h3>
              <p className="mt-4 text-sm leading-7 text-white/58">
                Membership, timings, personal training, recovery services, branch details, and
                onboarding support are one call away.
              </p>
            </motion.div>

            <div className="mt-7 space-y-4">
              {phoneLinks.map((phone) => {
                const Icon = phone.icon;
                return (
                  <motion.a
                    key={phone.href}
                    variants={scaleIn}
                    href={phone.href}
                    className="flex items-center gap-4 rounded-3xl border border-white/10 bg-iron-950/58 p-4 transition hover:border-ember-400/44 hover:bg-ember-600/14"
                    whileHover={{ x: 5 }}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember-600 text-white shadow-soft-red">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.22em] text-white/42">
                        Call now
                      </span>
                      <span className="mt-1 block text-lg font-black text-white">{phone.label}</span>
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <motion.a
              variants={scaleIn}
              href={brand.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-4 rounded-3xl border border-emerald-400/24 bg-emerald-500/12 p-4 text-white transition hover:bg-emerald-500"
              whileHover={{ x: 5 }}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.22em] text-white/52">
                  WhatsApp
                </span>
                <span className="mt-1 block text-lg font-black">Message instantly</span>
              </span>
            </motion.a>
          </motion.div>

          <motion.form
            action="https://formsubmit.co/rishabmishra054@gmail.com"
            method="POST"
            className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-glass backdrop-blur-xl sm:p-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New Youngster Fitness Hub Enquiry!" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_autoresponse" value="Thanks for reaching Youngster Fitness Hub. We will contact you shortly." />

            <motion.div variants={fadeUp} className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember-600 text-white shadow-soft-red">
                <Mail className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/42">
                  Enquiry form
                </p>
                <h3 className="mt-1 text-2xl font-black uppercase text-white">Book a callback</h3>
              </div>
            </motion.div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <InputField label="Full name" name="name" placeholder="Your name" required />
              <InputField label="Phone number" name="phone" placeholder="+91" type="tel" required />
              <InputField label="Goal" name="goal" placeholder="Fat loss, strength..." required />
              <InputField
                label="Preferred branch"
                name="branch"
                placeholder="Chandansar / Gaskopri"
                required
              />
            </div>

            <motion.label variants={fadeUp} className="mt-5 block">
              <span className="text-sm font-bold text-white/70">Message</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us what you want to achieve"
                required
                className="mt-3 w-full resize-none rounded-2xl border border-white/12 bg-iron-950/72 px-4 py-4 text-white outline-none transition placeholder:text-white/25 focus:border-ember-400/70 focus:ring-4 focus:ring-ember-500/15"
              />
            </motion.label>

            <motion.button
              variants={fadeUp}
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ember-600 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-soft-red transition hover:bg-ember-500"
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Enquiry
              <Send className="h-4 w-4" />
            </motion.button>

          </motion.form>
        </div>
      </div>
    </section>
  );
}

function InputField({
  label,
  name,
  placeholder,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <motion.label variants={fadeUp} className="block">
      <span className="text-sm font-bold text-white/70">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-3 h-14 w-full rounded-2xl border border-white/12 bg-iron-950/72 px-4 text-white outline-none transition placeholder:text-white/25 focus:border-ember-400/70 focus:ring-4 focus:ring-ember-500/15"
      />
    </motion.label>
  );
}
