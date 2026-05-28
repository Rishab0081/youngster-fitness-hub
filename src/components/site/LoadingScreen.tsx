"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-iron-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
        >
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid h-20 w-20 place-items-center rounded-2xl border border-ember-500/40 bg-white/[0.06] shadow-glow backdrop-blur-xl">
              <Dumbbell className="h-9 w-9 text-ember-300" strokeWidth={2.4} />
            </div>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.42em] text-white/48">
                Youngster
              </p>
              <h1 className="mt-2 font-display text-2xl font-black uppercase text-white">
                Fitness Hub
              </h1>
            </div>
            <div className="h-1 w-52 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-ember-700 via-ember-300 to-gold-300"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
