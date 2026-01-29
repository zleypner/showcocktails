"use client";

import { Star, Users, Sparkles } from "lucide-react";

interface HeroTabsProps {
  activeTab: "autoridad" | "social" | "exclusivo";
  onTabChange: (tab: "autoridad" | "social" | "exclusivo") => void;
}

export default function HeroTabs({ activeTab, onTabChange }: HeroTabsProps) {
  const tabs = [
    {
      id: "autoridad" as const,
      label: "Autoridad",
      icon: Star,
    },
    {
      id: "social" as const,
      label: "Social",
      icon: Users,
    },
    {
      id: "exclusivo" as const,
      label: "Exclusivo",
      icon: Sparkles,
    },
  ];

  return (
    <div className="flex justify-center gap-3 mb-8">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full
              transition-all duration-300
              font-sans text-sm md:text-base
              ${
                isActive
                  ? "bg-gold text-dark font-semibold shadow-lg"
                  : "bg-dark-light border border-gold/30 text-white hover:border-gold/60"
              }
              focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-dark
            `}
            aria-label={`Cambiar a modo ${tab.label}`}
            aria-pressed={isActive}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
