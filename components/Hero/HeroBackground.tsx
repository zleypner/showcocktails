"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface HeroBackgroundProps {
  imageSrc: string;
  alt: string;
}

export default function HeroBackground({ imageSrc, alt }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={imageSrc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={imageSrc}
            alt={alt}
            fill
            priority
            fetchPriority="high"
            className="object-cover"
            quality={85}
            sizes="100vw"
          />
          {/* Dark radial vignette overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-dark/60 to-dark/95" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
