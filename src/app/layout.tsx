import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, DM_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nurai Dental Clinic — Стоматология | Қошмамбет, Алматы",
  description:
    "Сіздің сау және әдемі күлкіңіз — біздің басты мақсатымыз. Заманауи стоматология, тәжірибелі мамандар, қолжетімді бағалар. Қошмамбет, Дихан 122/1.",
  keywords:
    "стоматология, тіс дәрігері, Қошмамбет, Алматы, кариес, протездеу, тазалау, брекет",
  authors: [{ name: "Nurai Dental Clinic" }],
  creator: "Nurai Dental Clinic",
  publisher: "Nurai Dental Clinic",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    url: "https://nurai-dental.kz",
    siteName: "Nurai Dental Clinic",
    title: "Nurai Dental Clinic — Стоматология",
    description:
      "Сіздің сау және әдемі күлкіңіз — біздің басты мақсатымыз. Заманауи стоматология, тәжірибелі мамандар, қолжетімді бағалар.",
    images: [
      {
        url: "https://framerusercontent.com/images/uOVfRThKNSjNHzoK8PrlehwY5M.jpg",
        width: 1200,
        height: 630,
        alt: "Nurai Dental Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nurai Dental Clinic — Стоматология",
    description:
      "Сіздің сау және әдемі күлкіңіз — біздің басты мақсатымыз. Заманауи стоматология, тәжірибелі мамандар.",
    images: ["https://framerusercontent.com/images/uOVfRThKNSjNHzoK8PrlehwY5M.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://nurai-dental.kz",
    languages: {
      "kk-KZ": "https://nurai-dental.kz",
      "ru-RU": "https://nurai-dental.kz/ru",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="kk"
      className={`${cormorant.variable} ${inter.variable} ${dmMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#2A2A2A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "Nurai Dental Clinic",
              description:
                "Заманауи стоматология, тәжірибелі мамандар, қолжетімді бағалар",
              url: "https://nurai-dental.kz",
              telephone: "+77711291999",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Дихан көшесі 122/1",
                addressLocality: "Қошмамбет",
                addressRegion: "Алматы облысы",
                addressCountry: "KZ",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 43.35,
                longitude: 76.95,
              },
              openingHours: "Mo-Su 09:00-19:00",
              priceRange: "₸₸",
              currenciesAccepted: "KZT",
              paymentAccepted: "Cash, Credit Card, Kaspi",
              medicalSpecialty: "Dentistry",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "127",
                bestRating: "5",
                worstRating: "1",
              },
            }),
          }}
        />
      </head>
      <body className="bg-cream text-charcoal font-body antialiased">{children}</body>
    </html>
  );
}
