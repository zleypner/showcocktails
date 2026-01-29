"use client";

import Hero from "@/components/Hero/Hero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import FadeCarousel from "@/components/Carousel/FadeCarousel";
import FeatureCard from "@/components/Cards/FeatureCard";
import ServiceCard from "@/components/Cards/ServiceCard";
import WhatsAppButton from "@/components/CTA/WhatsAppButton";
import Footer from "@/components/Footer/Footer";
import {
  Infinity,
  Users,
  Heart,
  Shield,
  Zap,
  CheckCircle2,
  GlassWater,
  Building2,
  PartyPopper,
  Sparkles,
  Cake,
  MessageCircle,
  Crown,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Quote Section Images
const carouselImages = [
  {
    src: "/assets/sections/victoria-shes-8OpyEpJVgiQ-unsplash.jpg",
    alt: "Experiencia premium de coctelería",
  },
  {
    src: "/assets/sections/alyona-yankovska-7EbGkOm8pWM-unsplash.jpg",
    alt: "Evento exclusivo con cocktail show",
  },
  {
    src: "/assets/sections/ani-augustine-le5W58JtVe0-unsplash.jpg",
    alt: "Celebración memorable con coctelería profesional",
  },
  {
    src: "/assets/sections/andrea-huls-pareja-Vs3Y1wNxZGo-unsplash.jpg",
    alt: "Evento elegante con coctelería de alta calidad",
  },
  {
    src: "/assets/sections/jacalyn-beales-CTNUH5dCTkU-unsplash.jpg",
    alt: "Experiencia única de cocktail show",
  },
  {
    src: "/assets/sections/olena-bohovyk-JjGLEN7T8xI-unsplash.jpg",
    alt: "Celebración premium con coctelería profesional",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Quote Section */}
      <section className="py-16 md:py-24 bg-dark">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="text-6xl md:text-7xl font-serif text-gold mb-4">
                99
              </div>
              <div className="space-y-4">
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-gold leading-relaxed">
                  Los famosos no preguntan quién hace los cócteles.
                </p>
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-white leading-relaxed">
                  Solo saben cuando son los correctos.
                </p>
              </div>
              <div className="w-24 h-px bg-gold my-6"></div>
              <p className="text-lg md:text-xl text-white/80 font-sans">
                Cuando la experiencia es correcta, se nota.
              </p>
              <p className="text-lg md:text-xl text-gold font-sans font-semibold">
                Y cuando se nota, se recuerda.
              </p>
            </div>
            <div>
              <FadeCarousel images={carouselImages} />
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 md:py-24 bg-dark-light">
        <Container>
          <SectionHeading
            eyebrow="¿POR QUÉ ELEGIRNOS?"
            title={
              <>
                ¿Por Qué <span className="text-gold">Cocktails Show CR</span>?
              </>
            }
            subtitle="No improvisamos. Planificamos, ejecutamos y cuidamos cada detalle para que vos solo disfrutes tu evento."
            underline
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard
              icon={<Infinity className="w-8 h-8" />}
              title="Experiencia que se nota"
              description="Equipo profesional con años de trayectoria creando eventos impecables y memorables."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Elegidos por quienes saben"
              description="Cientos de eventos realizados y clientes que vuelven porque la experiencia supera expectativas."
            />
            <FeatureCard
              icon={<Heart className="w-8 h-8" />}
              title="Atención hecha a tu medida"
              description="Cada evento se diseña con dedicación total, cuidando cada detalle como si fuera único."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Tranquilidad en cada paso"
              description="Procesos claros, comunicación constante y la seguridad de que todo está bajo control."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Nivel que se percibe"
              description="Presentación impecable y coctelería pensada para sorprender desde el primer vistazo."
            />
            <FeatureCard
              icon={<CheckCircle2 className="w-8 h-8" />}
              title="Momentos que dejan marca"
              description="Tu evento se distingue desde el primer trago hasta el último brindis."
            />
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-dark">
        <Container>
          <SectionHeading
            eyebrow="NUESTROS SERVICIOS"
            title={
              <>
                Experiencias Que <span className="text-gold">Ofrecemos</span>
              </>
            }
            subtitle="Cada evento es distinto. Nuestro cocktail show también."
            underline
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ServiceCard
              icon={<GlassWater className="w-10 h-10" />}
              title="Cocktail Show en Vivo"
              description="Espectáculo de coctelería profesional que cautiva a tus invitados."
            />
            <ServiceCard
              icon={<Building2 className="w-10 h-10" />}
              title="Eventos Corporativos"
              description="Experiencias premium para lanzamientos, conferencias y celebraciones empresariales."
              highlighted
            />
            <ServiceCard
              icon={<PartyPopper className="w-10 h-10" />}
              title="Bodas y Celebraciones"
              description="Hacemos de tu día especial una experiencia inolvidable."
            />
            <ServiceCard
              icon={<Sparkles className="w-10 h-10" />}
              title="Activaciones de Marca"
              description="Coctelería personalizada que potencia tu presencia y eleva la experiencia de tu marca."
            />
            <ServiceCard
              icon={<Cake className="w-10 h-10" />}
              title="Cumpleaños y Eventos Sociales"
              description="Desde íntimas reuniones hasta grandes fiestas, llevamos el show donde lo necesitás."
            />
          </div>
        </Container>
      </section>

      {/* Difference Section */}
      <section className="py-16 md:py-24 bg-dark-light">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <div className="text-gold mb-3">
              <Crown className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gold text-sm md:text-base uppercase tracking-wider mb-3 font-sans">
              LA DIFERENCIA
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-2">
              <span className="text-gold">Por Qué Somos el Mejor</span>
            </h2>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4">
              Cocktail Show del País
            </h2>
            <div className="w-24 h-px bg-gold mx-auto"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              "No llevamos solo una barra, llevamos una experiencia completa",
              "Bartenders profesionales, no improvisados",
              "Presentación impecable en cada detalle",
              "Coctelería pensada para sorprender",
              "Eventos que se sienten premium desde el primer trago",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-dark border border-gold/20 rounded-xl px-6 py-4 flex items-center gap-4 hover:border-gold/60 transition-all duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0" />
                <p className="text-white font-sans text-base md:text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Callout Card Section */}
      <section className="py-16 md:py-24 bg-dark">
        <Container>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center gap-3 mb-6">
              <Star className="w-5 h-5 text-gold" />
              <GlassWater className="w-5 h-5 text-gold" />
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
            <div className="bg-dark-light border border-gold/20 rounded-xl p-6 md:p-8 mb-8">
              <CheckCircle2 className="w-6 h-6 text-gold mx-auto mb-4" />
              <p className="text-white font-sans text-base md:text-lg mb-2">
                Eventos que se sienten premium desde el primer trago
              </p>
            </div>
            <p className="text-white font-sans text-lg md:text-xl">
              Si querés algo común, hay muchas opciones.
            </p>
            <p className="text-gold font-serif text-2xl md:text-3xl lg:text-4xl font-semibold">
              Si querés que tu evento destaque, estás en el lugar correcto.
            </p>
          </div>
        </Container>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 md:py-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/sections/maks-styazhkin-HxhbJ7EKbMM-unsplash.jpg"
            alt="Champagne tower at premium event"
            fill
            className="object-cover"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-dark/80 to-dark/95" />
        </div>

        <Container>
          <div className="relative z-10 text-center space-y-6 md:space-y-8">
            <div className="text-4xl mb-4">🥂</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
              Tu evento merece algo más
            </h2>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
              que
            </h2>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gold leading-tight font-bold">
              buenos tragos
            </h2>

            <div className="space-y-3 pt-4">
              <p className="text-white font-sans text-base md:text-lg">
                Cotizar no tiene costo ni compromiso.
              </p>
              <p className="text-white font-sans text-base md:text-lg">
                La experiencia, <span className="text-gold">sí marca la diferencia</span>.
              </p>
            </div>

            <div className="pt-6">
              <WhatsAppButton text="Cotizá tu evento GRATIS por WhatsApp" size="lg" />
            </div>

            <Link
              href="https://wa.me/message/MIHP5JIZMKGWK1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-white font-sans pt-4 hover:text-gold transition-colors duration-300"
            >
              <MessageCircle className="w-5 h-5 text-gold" aria-hidden="true" />
              <span>WhatsApp: 8322-3475</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
