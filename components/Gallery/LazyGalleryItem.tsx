"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface LazyGalleryItemProps {
  src: string;
  alt: string;
  size: "small" | "medium" | "large";
}

export default function LazyGalleryItem({ src, alt, size }: LazyGalleryItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const sizes = size === "large"
    ? "(max-width: 768px) 100vw, 50vw"
    : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

  return (
    <div
      ref={containerRef}
      className={`
        relative overflow-hidden rounded-lg sm:rounded-xl group cursor-pointer
        ${size === "large" ? "col-span-2 row-span-2" : ""}
        ${size === "medium" ? "col-span-2 md:col-span-1" : ""}
        ${size === "large" ? "aspect-square" : "aspect-[4/3]"}
      `}
    >
      {isVisible ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-all duration-500 group-hover:scale-110 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          sizes={sizes}
          loading="lazy"
          quality={75}
          onLoad={() => setIsLoaded(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-dark-light animate-pulse" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 md:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-white text-xs sm:text-sm font-sans">{alt}</p>
      </div>
    </div>
  );
}
