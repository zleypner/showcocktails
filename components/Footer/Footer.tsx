import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gold/20 py-10 sm:py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Section */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-gold flex items-center justify-center">
              <span className="text-gold text-base sm:text-xl">🥂</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif">
              <span className="text-white">Cocktails Show</span>{" "}
              <span className="text-gold">CR</span>
            </h3>
          </div>
          <p className="text-white/70 text-xs sm:text-sm md:text-base font-sans mb-3 sm:mb-4">
            Eventos · Experiencias · Coctelería Premium
          </p>
          <div className="w-16 sm:w-24 h-px bg-gold mx-auto"></div>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
          <Link
            href="https://wa.me/message/MIHP5JIZMKGWK1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white font-sans text-sm sm:text-base hover:text-gold transition-colors duration-300"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold" aria-hidden="true" />
            <span>Cotizá por WhatsApp</span>
          </Link>
          <div className="hidden sm:block w-px h-6 bg-gold/30"></div>
          <div className="flex items-center gap-2 text-white font-sans text-sm sm:text-base">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gold" aria-hidden="true" />
            <span>8322-3475</span>
          </div>
        </div>

        {/* Location */}
        <div className="text-center mb-6 sm:mb-8">
          <p className="text-white/70 text-xs sm:text-sm md:text-base font-sans flex items-center justify-center gap-2">
            <span>🇨🇷</span>
            <span>Costa Rica</span>
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 sm:pt-8 border-t border-gold/10">
          <p className="text-white/50 text-[10px] sm:text-xs md:text-sm font-sans">
            © 2026 Cocktails Show CR. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
