import { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string | ReactNode;
  subtitle?: string;
  className?: string;
  underline?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
  underline = false,
}: SectionHeadingProps) {
  return (
    <div className={`text-center mb-8 sm:mb-12 md:mb-16 px-2 ${className}`}>
      {eyebrow && (
        <p className="text-gold text-xs sm:text-sm md:text-base uppercase tracking-wider mb-2 sm:mb-3 font-sans">
          {eyebrow}
        </p>
      )}
      <div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-3 sm:mb-4">
          {title}
        </h2>
        {underline && (
          <div className="w-16 sm:w-24 h-0.5 bg-gold mx-auto mt-2" />
        )}
      </div>
      {subtitle && (
        <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-sans mt-3 sm:mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
