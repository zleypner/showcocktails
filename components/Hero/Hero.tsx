"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Users, Sparkles } from "lucide-react";
import HeroBackground from "./HeroBackground";
import WhatsAppButton from "../CTA/WhatsAppButton";

type HeroMode = "autoridad" | "social" | "exclusivo";

const heroContent = {
  autoridad: {
    headline: "El cocktail show que eleva cualquier evento",
    subheadline: "Más que tragos: creamos experiencias que tus invitados recuerdan.",
    cta: "Cotizá tu evento GRATIS por WhatsApp",
    image: "/assets/hero/alex-voulgaris-fVaoxmNU46o-unsplash.jpg",
  },
  social: {
    headline: "Los eventos que todos recuerdan tienen algo en común",
    subheadline: "Coctelería profesional, presentación impecable y cero preocupaciones para vos.",
    cta: "Solicitá tu cotización gratuita",
    image: "/assets/hero/kevin-kelly-PPneSBqfCCU-unsplash.jpg",
  },
  exclusivo: {
    headline: "No todos los eventos merecen el mismo cocktail show",
    subheadline: "Diseñamos experiencias de coctelería a la altura de tu evento.",
    cta: "Cotizá sin compromiso",
    image: "/assets/hero/nikita-tikhomirov-vAkIPzXOSOc-unsplash.jpg",
  },
};

const trustItems = [
  { icon: Star, text: "+200 eventos exitosos" },
  { icon: Users, text: "Clientes 100% satisfechos" },
  { icon: Sparkles, text: "Experiencia premium" },
];

export default function Hero() {
  const [activeMode, setActiveMode] = useState<HeroMode>("autoridad");
  const content = heroContent[activeMode];

  // Auto-rotate through hero modes every 4 seconds
  useEffect(() => {
    const modes: HeroMode[] = ["autoridad", "social", "exclusivo"];
    let currentIndex = modes.indexOf("autoridad");

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % modes.length;
      setActiveMode(modes[currentIndex]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroBackground imageSrc={content.image} alt={content.headline} />

      <div className="relative z-10 w-full">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 sm:pb-32">
          {/* Brand Name */}
          <div className="text-center mb-6 sm:mb-8">
            <p className="text-white text-xs sm:text-sm md:text-base font-sans flex items-center justify-center gap-2">
              <span>🥂</span>
              <span className="uppercase tracking-wider">COCKTAILS SHOW CR</span>
            </p>
          </div>

          {/* Content */}
          <div className="text-center space-y-4 sm:space-y-6 md:space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4 sm:space-y-6"
              >
                <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-white leading-tight px-2">
                  {content.headline}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-sans max-w-3xl mx-auto px-2">
                  {content.subheadline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTA Button */}
            <div className="pt-2 sm:pt-4 px-2">
              <WhatsAppButton text={content.cta} size="lg" />
            </div>

            {/* Trust Row */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 pt-6 sm:pt-8">
              {trustItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-white/80 text-xs sm:text-sm md:text-base"
                  >
                    <Icon className="w-4 h-4 md:w-5 md:h-5 text-gold" aria-hidden="true" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
