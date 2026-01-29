# Cocktails Show CR - Setup Guide

## Project Structure

```
showcocktails/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx             # Main landing page
│   └── globals.css          # Global styles
├── components/
│   ├── Container.tsx        # Container wrapper
│   ├── SectionHeading.tsx   # Section heading component
│   ├── CTA/
│   │   └── WhatsAppButton.tsx
│   ├── Hero/
│   │   ├── Hero.tsx
│   │   ├── HeroTabs.tsx
│   │   └── HeroBackground.tsx
│   ├── Carousel/
│   │   └── FadeCarousel.tsx
│   ├── Cards/
│   │   ├── FeatureCard.tsx
│   │   └── ServiceCard.tsx
│   └── Footer/
│       └── Footer.tsx
├── public/
│   └── assets/
│       ├── hero/            # Hero background images
│       └── sections/         # Section images
└── [config files]
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Add your images to the following locations:
   - `/public/assets/hero/autoridad.jpg`
   - `/public/assets/hero/social.jpg`
   - `/public/assets/hero/exclusivo.jpg`
   - `/public/assets/sections/quote-1.jpg`
   - `/public/assets/sections/quote-2.jpg`
   - `/public/assets/sections/quote-3.jpg`
   - `/public/assets/sections/final-cta.jpg`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Features Implemented

✅ Hero section with 3 mode tabs (Autoridad/Social/Exclusivo)
✅ Background image switching with fade transitions
✅ Quote section with auto-advancing carousel
✅ Why Choose section with 6 feature cards
✅ Services section with 5 service cards
✅ Difference section with bullet points
✅ Callout card section
✅ Final CTA section with background image
✅ Footer with contact information
✅ Fully responsive design
✅ Accessibility features (ARIA labels, focus states)
✅ WhatsApp integration (links to provided URL)
✅ SEO metadata

## Customization

### Colors
Edit `tailwind.config.ts` to change the gold color:
```typescript
gold: {
  DEFAULT: "#D6A93A",  // Change this
  // ...
}
```

### WhatsApp Link
Edit `components/CTA/WhatsAppButton.tsx`:
```typescript
href="https://wa.me/message/MIHP5JIZMKGWK1"  // Change this
```

### Phone Number
The phone number appears in multiple places:
- `components/Footer/Footer.tsx`
- `app/page.tsx` (Final CTA section)
- `components/CTA/WhatsAppButton.tsx` (default prop)

## Build for Production

```bash
npm run build
npm start
```
