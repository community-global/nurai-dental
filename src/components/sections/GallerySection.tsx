"use client";

import { useState } from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function GallerySection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prev = () =>
    setLightbox((l) => (l !== null ? (l - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null));
  const next = () =>
    setLightbox((l) => (l !== null ? (l + 1) % GALLERY_IMAGES.length : null));

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="section-eyebrow">Галерея</p>
          <h2 className="section-title max-w-xl">
            Заманауи кеңістік,{" "}
            <em className="italic text-sage-dark">жайлы атмосфера</em>
          </h2>
          <p className="mt-4 text-charcoal-light text-sm">
            Кез келген суретті ашып, толық көлемде көре аласыз.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div
          className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3"
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.7s ease 0.2s",
          }}
        >
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-2xl bg-ivory"
              onClick={() => openLightbox(i)}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: `opacity 0.5s ease ${80 * i}ms, transform 0.5s ease ${80 * i}ms`,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={400}
                height={img.aspect === "portrait" ? 600 : 300}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ display: "block" }}
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 text-white/70 hover:text-white bg-white/10 rounded-full p-3 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="max-w-4xl max-h-[80vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={GALLERY_IMAGES[lightbox].src}
              alt={GALLERY_IMAGES[lightbox].alt}
              width={1200}
              height={900}
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
            <p className="text-center text-white/50 text-sm mt-3 font-mono">
              {lightbox + 1} / {GALLERY_IMAGES.length}
            </p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-3 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
