"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Dumbbell, Menu, X } from "lucide-react";
import { useState } from "react";
import { brand, navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const handleNavigate = () => setIsOpen(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[75] px-4 pt-4 sm:px-6"
      initial={{ y: -26, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
    >
      <nav
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-4 transition-all duration-500 sm:h-[72px] sm:px-5",
          scrolled
            ? "border-white/12 bg-iron-950/70 shadow-glass backdrop-blur-2xl"
            : "border-white/8 bg-white/[0.025] backdrop-blur-sm"
        )}
        aria-label="Main navigation"
      >
        <a href="#home" className="group flex items-center gap-3" aria-label="Youngster Fitness Hub home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-ember-600 text-white shadow-soft-red transition-transform duration-300 group-hover:scale-105">
            <Dumbbell className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="hidden leading-none sm:block">
            <span className="block text-sm font-black uppercase tracking-[0.22em] text-white">
              Youngster
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.34em] text-white/42">
              Fitness Hub
            </span>
          </span>
          <span className="block text-sm font-black uppercase tracking-[0.16em] text-white sm:hidden">
            {brand.shortName}
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-white/64 transition hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#pricing"
            className="rounded-full border border-white/12 px-5 py-2.5 text-sm font-bold text-white/82 transition hover:border-ember-400/50 hover:text-white"
          >
            Plans
          </a>
          <a
            href="#contact"
            className="rounded-full bg-ember-600 px-5 py-2.5 text-sm font-black text-white shadow-soft-red transition hover:-translate-y-0.5 hover:bg-ember-500"
          >
            Join Now
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.055] text-white lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[28px] border border-white/12 bg-iron-950/92 shadow-glass backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
          >
            <div className="grid gap-1 p-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavigate}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-white/76 transition hover:bg-white/[0.075] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleNavigate}
                className="mt-2 rounded-2xl bg-ember-600 px-4 py-3 text-center text-base font-black text-white shadow-soft-red"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
