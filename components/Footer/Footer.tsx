import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gold/20 py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center">
              <span className="text-gold text-xl">🥂</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-serif">
              <span className="text-white">Cocktails Show</span>{" "}
              <span className="text-gold">CR</span>
            </h3>
          </div>
          <p className="text-white/70 text-sm md:text-base font-sans mb-4">
            Eventos · Experiencias · Coctelería Premium
          </p>
          <div className="w-24 h-px bg-gold mx-auto"></div>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-8">
          <Link
            href="https://wa.me/message/MIHP5JIZMKGWK1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white font-sans hover:text-gold transition-colors duration-300"
          >
            <MessageCircle className="w-5 h-5 text-gold" aria-hidden="true" />
            <span>Cotizá por WhatsApp</span>
          </Link>
          <div className="hidden md:block w-px h-6 bg-gold/30"></div>
          <div className="flex items-center gap-2 text-white font-sans">
            <Phone className="w-5 h-5 text-gold" aria-hidden="true" />
            <span>8322-3475</span>
          </div>
        </div>

        {/* Location */}
        <div className="text-center mb-8">
          <p className="text-white/70 text-sm md:text-base font-sans flex items-center justify-center gap-2">
            <span>🇨🇷</span>
            <span>Costa Rica</span>
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-gold/10">
          <p className="text-white/50 text-xs md:text-sm font-sans">
            © 2026 Cocktails Show CR. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
