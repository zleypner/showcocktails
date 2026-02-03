"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface FadeCarouselProps {
  images: Array<{
    src: string;
    alt: string;
  }>;
  interval?: number;
}

export default function FadeCarousel({
  images,
  interval = 3000,
}: FadeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  // Calculate which images to render: current and next only
  const imagesToRender = useMemo(() => {
    if (images.length === 0) return [];
    if (images.length === 1) return [{ ...images[0], index: 0, isNext: false }];

    const nextIndex = (currentIndex + 1) % images.length;
    return [
      { ...images[currentIndex], index: currentIndex, isNext: false },
      { ...images[nextIndex], index: nextIndex, isNext: true },
    ];
  }, [images, currentIndex]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-[280px] sm:h-[350px] md:h-[450px] lg:h-[550px] rounded-xl sm:rounded-2xl overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            fill
            className="object-cover"
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        </motion.div>
      </AnimatePresence>

      {/* Preload next image only - hidden but in DOM for browser preload */}
      {images.length > 1 && imagesToRender.find(img => img.isNext) && (
        <div className="absolute inset-0 opacity-0 pointer-events-none" aria-hidden="true">
          <Image
            src={imagesToRender.find(img => img.isNext)!.src}
            alt=""
            fill
            className="object-cover"
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        </div>
      )}

      {/* Dots indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5 sm:gap-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                w-2 h-2 rounded-full transition-all duration-300
                ${
                  index === currentIndex
                    ? "bg-gold w-6 sm:w-8"
                    : "bg-white/40 hover:bg-white/60"
                }
              `}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
