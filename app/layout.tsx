import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Cocktails Show CR | Experiencias Premium de Coctelería",
  description: "Diseñamos experiencias de coctelería a la altura de tu evento. Más de 200 eventos exitosos. Coctelería profesional, presentación impecable y cero preocupaciones para vos.",
  openGraph: {
    title: "Cocktails Show CR | Experiencias Premium de Coctelería",
    description: "Diseñamos experiencias de coctelería a la altura de tu evento.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
