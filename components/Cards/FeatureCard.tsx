import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-dark-light border border-gold/20 rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 hover:border-gold/60 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="text-gold flex-shrink-0 mt-0.5 sm:mt-1 [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-8 sm:[&>svg]:h-8">{icon}</div>
        <div>
          <h3 className="text-white text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 font-sans">
            {title}
          </h3>
          <p className="text-white/70 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
