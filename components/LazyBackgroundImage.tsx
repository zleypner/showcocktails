"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import Image from "next/image";

interface LazyBackgroundImageProps {
  src: string;
  alt: string;
  children?: ReactNode;
  className?: string;
  overlayClassName?: string;
  quality?: number;
}

export default function LazyBackgroundImage({
  src,
  alt,
  children,
  className = "",
  overlayClassName = "",
  quality = 80,
}: LazyBackgroundImageProps) {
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
        rootMargin: "300px",
        threshold: 0,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`absolute inset-0 z-0 ${className}`}>
      {isVisible ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          quality={quality}
          sizes="100vw"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-dark" />
      )}
      {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
      {children}
    </div>
  );
}
