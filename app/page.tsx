"use client";

import Hero from "@/components/Hero/Hero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import FadeCarousel from "@/components/Carousel/FadeCarousel";
import FeatureCard from "@/components/Cards/FeatureCard";
import ServiceCard from "@/components/Cards/ServiceCard";
import WhatsAppButton from "@/components/CTA/WhatsAppButton";
import Footer from "@/components/Footer/Footer";
import LazyGalleryItem from "@/components/Gallery/LazyGalleryItem";
import LazyBackgroundImage from "@/components/LazyBackgroundImage";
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
} from "lucide-react";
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
  {
    src: "/assets/sections/ambitious-studio-rick-barrett-UyF3Tal_KXw-unsplash.jpg",
    alt: "Cóctel artesanal preparado con maestría",
  },
  {
    src: "/assets/sections/ash-edmonds-fsI-_MRsic0-unsplash.jpg",
    alt: "Momento especial con coctelería de autor",
  },
  {
    src: "/assets/sections/brooke-lark-t7wg7BJU2-s-unsplash.jpg",
    alt: "Bebidas elegantes para tu evento",
  },
];

// Service Section Images
const serviceImages = {
  cocktailShow: "/assets/sections/aleksey-cherenkevich-lYI7h0UM18A-unsplash.jpg",
  corporate: "/assets/sections/helena-lopes-N5EpMRLrzvg-unsplash.jpg",
  weddings: "/assets/sections/frames-for-your-heart-YKZ4PRqWE4w-unsplash.jpg",
  brandActivation: "/assets/sections/igor-stepanov-rNKKUsIJNd4-unsplash.jpg",
  birthdays: "/assets/sections/no-revisions-gA81ZTsql68-unsplash.jpg",
  vip: "/assets/sections/svitlana-vexxZA_JNso-unsplash.jpg",
};

// Gallery Images
const galleryImages: Array<{ src: string; alt: string; size: "small" | "medium" | "large" }> = [
  {
    src: "/assets/sections/anima-visual-KNejiz13lCs-unsplash.jpg",
    alt: "Cóctel artesanal premium",
    size: "large",
  },
  {
    src: "/assets/sections/ash-edmonds-96EOKC5d200-unsplash.jpg",
    alt: "Experiencia de coctelería",
    size: "small",
  },
  {
    src: "/assets/sections/chas-turansky-93SyHCNujyU-unsplash.jpg",
    alt: "Cóctel clásico elegante",
    size: "small",
  },
  {
    src: "/assets/sections/createasea-bRWccOdrF44-unsplash.jpg",
    alt: "Bebida refrescante",
    size: "medium",
  },
  {
    src: "/assets/sections/dogu-tuncer-CyvVuIJ8YBI-unsplash.jpg",
    alt: "Cóctel de autor",
    size: "medium",
  },
  {
    src: "/assets/sections/kim-daniels-0eNtGDz8Ols-unsplash.jpg",
    alt: "Momento de brindis",
    size: "large",
  },
  {
    src: "/assets/sections/m-s-meeuwesen-QYWYnzvPTAQ-unsplash.jpg",
    alt: "Presentación de bebidas",
    size: "small",
  },
  {
    src: "/assets/sections/sam-hojati-pb7oJwtNVU4-unsplash.jpg",
    alt: "Cóctel tropical",
    size: "small",
  },
  {
    src: "/assets/sections/sara-cervera-F7HkGy4U0fo-unsplash.jpg",
    alt: "Bebida elegante",
    size: "medium",
  },
  {
    src: "/assets/sections/natalia-marcelewicz-xXNXu1TdSUU-unsplash.jpg",
    alt: "Evento de coctelería",
    size: "medium",
  },
  {
    src: "/assets/sections/frames-for-your-heart-shHq4kGdAaU-unsplash.jpg",
    alt: "Celebración premium",
    size: "large",
  },
  {
    src: "/assets/sections/alessio-zaccaria-zt0p3BYtDfM-unsplash.jpg",
    alt: "Cóctel sofisticado",
    size: "small",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Quote Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 md:space-y-8 order-2 md:order-1">
              <div className="space-y-3 sm:space-y-4">
                <p className="text-4xl sm:text-5xl md:text-6xl font-serif text-gold leading-tight italic">
                  Los famosos no preguntan quién hace los cócteles.
                </p>
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-white leading-relaxed">
                  Solo saben cuando son los correctos.
                </p>
              </div>
              <div className="w-16 sm:w-24 h-px bg-gold my-4 sm:my-6"></div>
              <p className="text-base sm:text-lg md:text-xl text-white/80 font-sans">
                Cuando la experiencia es correcta, se nota.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-gold font-sans font-semibold">
                Y cuando se nota, se recuerda.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <FadeCarousel images={carouselImages} />
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark-light">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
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
      <section className="py-12 sm:py-16 md:py-24 bg-dark">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <ServiceCard
              icon={<GlassWater className="w-10 h-10" />}
              title="Cocktail Show en Vivo"
              description="Espectáculo de coctelería profesional que cautiva a tus invitados."
              imageSrc={serviceImages.cocktailShow}
            />
            <ServiceCard
              icon={<Building2 className="w-10 h-10" />}
              title="Eventos Corporativos"
              description="Experiencias premium para lanzamientos, conferencias y celebraciones empresariales."
              highlighted
              imageSrc={serviceImages.corporate}
            />
            <ServiceCard
              icon={<PartyPopper className="w-10 h-10" />}
              title="Bodas y Celebraciones"
              description="Hacemos de tu día especial una experiencia inolvidable."
              imageSrc={serviceImages.weddings}
            />
            <ServiceCard
              icon={<Sparkles className="w-10 h-10" />}
              title="Activaciones de Marca"
              description="Coctelería personalizada que potencia tu presencia y eleva la experiencia de tu marca."
              imageSrc={serviceImages.brandActivation}
            />
            <ServiceCard
              icon={<Cake className="w-10 h-10" />}
              title="Cumpleaños y Eventos Sociales"
              description="Desde íntimas reuniones hasta grandes fiestas, llevamos el show donde lo necesitás."
              imageSrc={serviceImages.birthdays}
            />
            <ServiceCard
              icon={<Crown className="w-10 h-10" />}
              title="Eventos VIP"
              description="Servicio premium con atención exclusiva y personalizada para experiencias de alto nivel."
              imageSrc={serviceImages.vip}
            />
          </div>
        </Container>
      </section>

      {/* Difference Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark-light">
        <Container>
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="text-gold mb-2 sm:mb-3">
              <Crown className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
            </div>
            <p className="text-gold text-xs sm:text-sm md:text-base uppercase tracking-wider mb-2 sm:mb-3 font-sans">
              LA DIFERENCIA
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-1 sm:mb-2">
              <span className="text-gold">Por Qué Somos el Mejor</span>
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-3 sm:mb-4">
              Cocktail Show del País
            </h2>
            <div className="w-16 sm:w-24 h-px bg-gold mx-auto"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
            {[
              "No llevamos solo una barra, llevamos una experiencia completa",
              "Bartenders profesionales, no improvisados",
              "Presentación impecable en cada detalle",
              "Coctelería pensada para sorprender",
              "Eventos que se sienten premium desde el primer trago",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-dark border border-gold/20 rounded-lg sm:rounded-xl px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 sm:gap-4 hover:border-gold/60 transition-all duration-300"
              >
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-gold flex-shrink-0" />
                <p className="text-white font-sans text-sm sm:text-base md:text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark">
        <Container>
          <SectionHeading
            eyebrow="NUESTRA GALERÍA"
            title={
              <>
                Momentos Que <span className="text-gold">Inspiran</span>
              </>
            }
            subtitle="Cada evento es una historia. Cada cóctel, una obra de arte."
            underline
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            {galleryImages.map((image, index) => (
              <LazyGalleryItem
                key={index}
                src={image.src}
                alt={image.alt}
                size={image.size}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-16 sm:py-20 md:py-32 bg-dark overflow-hidden">
        <LazyBackgroundImage
          src="/assets/sections/maks-styazhkin-HxhbJ7EKbMM-unsplash.jpg"
          alt="Champagne tower at premium event"
          overlayClassName="bg-gradient-radial from-transparent via-dark/80 to-dark/95"
          quality={85}
        />

        <Container>
          <div className="relative z-10 text-center space-y-4 sm:space-y-6 md:space-y-8 px-2">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-4">🥂</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white leading-tight">
              Tu evento merece algo más
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white leading-tight">
              que
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-gold leading-tight font-bold">
              buenos tragos
            </h2>

            <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4">
              <p className="text-white font-sans text-sm sm:text-base md:text-lg">
                Cotizar no tiene costo ni compromiso.
              </p>
              <p className="text-white font-sans text-sm sm:text-base md:text-lg">
                La experiencia, <span className="text-gold">sí marca la diferencia</span>.
              </p>
            </div>

            <div className="pt-4 sm:pt-6">
              <WhatsAppButton text="Cotizá tu evento GRATIS por WhatsApp" size="lg" />
            </div>

            <Link
              href="https://wa.me/message/MIHP5JIZMKGWK1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-white font-sans text-sm sm:text-base pt-3 sm:pt-4 hover:text-gold transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold" aria-hidden="true" />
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
