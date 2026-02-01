import { MessageCircle } from "lucide-react";
import Link from "next/link";

interface WhatsAppButtonProps {
  text: string;
  phone?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  message?: string;
}

export default function WhatsAppButton({
  text,
  phone = "8322-3475",
  className = "",
  size = "lg",
  message = "Hola! quiero cotizar un evento!",
}: WhatsAppButtonProps) {
  const sizeClasses = {
    sm: "px-3 sm:px-4 py-2 text-xs sm:text-sm",
    md: "px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base",
    lg: "px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg",
  };

  // Use the exact WhatsApp Business API link
  const whatsappUrl = "https://wa.me/message/MIHP5JIZMKGWK1";

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-3
        bg-gold text-dark font-semibold
        rounded-xl shadow-lg
        transition-all duration-300
        hover:bg-gold-light hover:shadow-xl hover:scale-105
        focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-dark
        ${sizeClasses[size]}
        ${className}
      `}
      aria-label={`${text} - WhatsApp ${phone}`}
    >
      <MessageCircle className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
      <span>{text}</span>
    </Link>
  );
}
