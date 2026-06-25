# Nurai Dental Clinic — Next.js Website

Full production-ready recreation of the Nurai Dental Framer site using Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout with fonts, SEO metadata, JSON-LD
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles + Tailwind
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx         # Sticky nav, mobile menu, language switcher
│   │   ├── Footer.tsx         # Footer with links + contact
│   │   └── MobileBottomNav.tsx # Fixed bottom bar (mobile)
│   ├── sections/
│   │   ├── HeroSection.tsx        # Hero with image, stats, CTAs
│   │   ├── WhySection.tsx         # Features grid (6 cards)
│   │   ├── ServicesSection.tsx    # Services grid + marquee ticker
│   │   ├── PricingSection.tsx     # Pricing cards on dark bg
│   │   ├── ProcessSection.tsx     # 5-step process flow
│   │   ├── GallerySection.tsx     # Masonry grid + lightbox
│   │   ├── BeforeAfterSection.tsx # Interactive drag slider
│   │   ├── ReviewsSection.tsx     # Review cards + aggregate rating
│   │   ├── FAQSection.tsx         # Accordion FAQ
│   │   ├── AppointmentSection.tsx # Booking form → WhatsApp
│   │   └── ContactSection.tsx     # Contact info + embedded map
│   └── ui/
│       ├── WhatsAppFAB.tsx    # Floating WhatsApp button
│       └── AnimatedSection.tsx # Scroll-triggered animation wrapper
├── lib/
│   └── constants.ts       # All content: text, images, pricing, etc.
└── types/
    └── index.ts           # TypeScript types
```

## ✨ Features

- **Next.js 14** App Router with TypeScript
- **Tailwind CSS** with custom design tokens (sage, ivory, charcoal, gold palette)
- **Cormorant Garamond** display font + **Inter** body font
- **Scroll animations** via `react-intersection-observer`
- **WhatsApp integration** — form submits directly open WA chat with pre-filled message
- **Before/After slider** — drag-to-compare, touch-supported
- **Lightbox gallery** — click any photo for full-screen view
- **Interactive FAQ accordion**
- **Booking form** with service selector and date picker
- **Google Maps embed** for location
- **Mobile bottom navigation bar**
- **Floating WhatsApp FAB** (desktop)
- **Full SEO** — meta tags, OG/Twitter cards, JSON-LD schema, canonical
- **Responsive** — works on all screen sizes
- **Kaspi mention** in pricing notes (Kazakhstan market)
- **Language switcher** UI (KZ / RU — extend with i18n library as needed)

## 🔧 Customization

Edit `src/lib/constants.ts` to update:
- Phone number / WhatsApp number
- Address, hours
- Services list
- Pricing
- Gallery images (Framer CDN URLs, or replace with your own)
- Review texts
- FAQ answers

## 🌐 Deploy

Recommended: **Vercel** (zero config for Next.js)

```bash
npx vercel
```

Or build static export:
```bash
npm run build
```

## 📱 WhatsApp Flow

The appointment form collects name, phone, service, date, and comment.
On submit, it opens WhatsApp with a pre-formatted message — no backend needed.

Direct WhatsApp link format:
```
https://wa.me/77471291999?text=Жаңа+жазылу%0AАты:...
```
