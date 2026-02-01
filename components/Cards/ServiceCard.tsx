import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
}

export default function ServiceCard({
  icon,
  title,
  description,
  highlighted = false,
}: ServiceCardProps) {
  return (
    <div
      className={`
        bg-dark-light border rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8
        transition-all duration-300
        hover:shadow-lg hover:shadow-gold/10
        ${
          highlighted
            ? "border-gold/60 shadow-lg shadow-gold/10"
            : "border-gold/20 hover:border-gold/60"
        }
      `}
    >
      <div className="text-gold mb-3 sm:mb-4 [&>svg]:w-8 [&>svg]:h-8 sm:[&>svg]:w-10 sm:[&>svg]:h-10">{icon}</div>
      <h3 className="text-white text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 font-sans">
        {title}
      </h3>
      <p className="text-white/70 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
        {description}
      </p>
    </div>
  );
}
