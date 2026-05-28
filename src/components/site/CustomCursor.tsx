"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CustomCursor() {
  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const x = useSpring(mouseX, { stiffness: 130, damping: 24, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 130, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX - 120);
      mouseY.set(event.clientY - 120);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed z-[70] h-60 w-60 rounded-full bg-ember-600/18 blur-3xl mix-blend-screen"
      style={{ x, y }}
    />
  );
}
