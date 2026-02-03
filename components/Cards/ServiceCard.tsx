"use client";

import { ReactNode, useState, useEffect, useRef } from "react";
import Image from "next/image";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
  imageSrc?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  highlighted = false,
  imageSrc,
}: ServiceCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [imageSrc]);

  return (
    <div
      ref={cardRef}
      className={`
        relative overflow-hidden border rounded-lg sm:rounded-xl
        transition-all duration-300
        hover:shadow-lg hover:shadow-gold/10
        group
        min-h-[200px] sm:min-h-[240px]
        ${
          highlighted
            ? "border-gold/60 shadow-lg shadow-gold/10"
            : "border-gold/20 hover:border-gold/60"
        }
      `}
    >
      {imageSrc && (
        <div className="absolute inset-0 z-0">
          {isVisible ? (
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
              quality={75}
            />
          ) : (
            <div className="absolute inset-0 bg-dark-light" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/40" />
        </div>
      )}
      <div className={`relative z-10 p-4 sm:p-6 md:p-8 ${!imageSrc ? 'bg-dark-light' : ''}`}>
        <div className="text-gold mb-3 sm:mb-4 [&>svg]:w-8 [&>svg]:h-8 sm:[&>svg]:w-10 sm:[&>svg]:h-10">{icon}</div>
        <h3 className="text-white text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 font-sans">
          {title}
        </h3>
        <p className="text-white/70 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
          {description}
        </p>
      </div>
    </div>
  );
}
