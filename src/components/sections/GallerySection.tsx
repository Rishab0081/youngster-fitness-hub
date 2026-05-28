"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/site";
import { scaleIn, staggerContainer, viewport } from "@/lib/animations";

const layoutMap = {
  feature: "col-span-full md:col-span-3 md:row-span-2 h-[20rem] sm:h-[24rem] md:h-[26rem]",
  portrait: "col-span-full sm:col-span-1 md:col-span-2 md:row-span-2 h-[20rem] sm:h-[22rem] md:h-[26rem]",
  landscape: "col-span-full md:col-span-2 h-[15rem] sm:h-[17rem] md:h-[19rem]",
  wide: "col-span-full md:col-span-3 h-[15rem] sm:h-[17rem] md:h-[19rem]"
} as const;

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => nextIndex(current));
      if (event.key === "ArrowLeft") setActiveIndex((current) => prevIndex(current));
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const nextIndex = (value: number | null) => {
    if (value === null) return null;
    return (value + 1) % galleryImages.length;
  };

  const prevIndex = (value: number | null) => {
    if (value === null) return null;
    return value === 0 ? galleryImages.length - 1 : value - 1;
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#06080d] section-padding">
      <div
        aria-hidden="true"
        className="absolute -left-20 top-10 h-[35rem] w-[28rem] rounded-full bg-ember-600/16 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-44 h-[30rem] w-[24rem] rounded-full bg-gold-300/10 blur-[110px]"
      />
      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Gallery"
          title="Real gym visuals. Cinematic floor energy."
          description="Explore Youngster Fitness Hub through real, unfiltered gym moments captured on the floor."
        />

        <motion.div
          className="grid auto-rows-[8rem] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5 md:auto-rows-[9rem]"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              variants={scaleIn}
              whileHover={{ y: -6 }}
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045] text-left shadow-glass ${layoutMap[image.layout]}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent" />
              <div className="absolute inset-0 bg-ember-600/0 mix-blend-overlay transition duration-500 group-hover:bg-ember-600/20" />
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/18 bg-black/35 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white/78 backdrop-blur-xl">
                  0{index + 1}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur-xl">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/12 bg-black/34 px-4 py-3 backdrop-blur-xl">
                <p className="text-sm font-black uppercase text-white">{image.caption}</p>
                <p className="mt-1 text-xs text-white/70">{image.alt}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-[95] bg-black/88 p-4 backdrop-blur-xl sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/44 text-white transition hover:bg-ember-600 sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-3 sm:gap-6">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => setActiveIndex((current) => prevIndex(current))}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/44 text-white transition hover:bg-ember-600 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={galleryImages[activeIndex].src}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative flex h-[80vh] w-full items-center justify-center overflow-hidden rounded-[30px] border border-white/12 bg-black/35"
              >
                <Image
                  src={galleryImages[activeIndex].src}
                  alt={galleryImages[activeIndex].alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/12 bg-black/45 px-4 py-3 text-white/84 backdrop-blur-xl sm:left-6 sm:right-6 sm:bottom-6">
                  <p className="text-sm font-black uppercase text-white">
                    {galleryImages[activeIndex].caption}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm">{galleryImages[activeIndex].alt}</p>
                </div>
              </motion.div>

              <button
                type="button"
                aria-label="Next image"
                onClick={() => setActiveIndex((current) => nextIndex(current))}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/44 text-white transition hover:bg-ember-600 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
