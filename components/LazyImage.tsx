"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface LazyImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  quality?: number;
  priority?: boolean;
  rootMargin?: string;
}

export default function LazyImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  className = "",
  quality = 75,
  priority = false,
  rootMargin = "200px",
}: LazyImageProps) {
  const [isVisible, setIsVisible] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [priority, rootMargin]);

  if (fill) {
    return (
      <div ref={containerRef} className="absolute inset-0">
        {isVisible ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            quality={quality}
            loading={priority ? undefined : "lazy"}
            priority={priority}
            onLoad={() => setIsLoaded(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-dark-light animate-pulse" />
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      {isVisible ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          quality={quality}
          loading={priority ? undefined : "lazy"}
          priority={priority}
          onLoad={() => setIsLoaded(true)}
        />
      ) : (
        <div
          className="bg-dark-light animate-pulse"
          style={{ width: width || '100%', height: height || '100%' }}
        />
      )}
    </div>
  );
}
