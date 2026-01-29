import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-dark-light border border-gold/20 rounded-xl p-6 md:p-8 hover:border-gold/60 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
      <div className="flex items-start gap-4">
        <div className="text-gold flex-shrink-0 mt-1">{icon}</div>
        <div>
          <h3 className="text-white text-xl md:text-2xl font-semibold mb-3 font-sans">
            {title}
          </h3>
          <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
