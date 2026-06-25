"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { BEFORE_IMAGE, AFTER_IMAGE } from "@/lib/constants";

export default function BeforeAfterSection() {
  const { ref: sectionRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    updateSlider(e.clientX);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (dragging) updateSlider(e.clientX);
  };
  const onMouseUp = () => setDragging(false);

  const onTouchStart = (e: React.TouchEvent) => {
    setDragging(true);
    updateSlider(e.touches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (dragging) updateSlider(e.touches[0].clientX);
  };
  const onTouchEnd = () => setDragging(false);

  return (
    <section className="py-20 lg:py-32 bg-ivory" ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="section-eyebrow">Дейін / Кейін</p>
          <h2 className="section-title">
            Нәтиже өзі{" "}
            <em className="italic text-sage-dark">сөйлейді</em>
          </h2>
          <p className="mt-4 text-charcoal-light text-sm">
            Емдеуге дейінгі және кейінгі шынайы өзгерістер.
          </p>
        </div>

        {/* Slider */}
        <div
          className="relative"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(30px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-3xl cursor-col-resize select-none"
            style={{ aspectRatio: "16/9", userSelect: "none" }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* AFTER image (full width) */}
            <div className="absolute inset-0">
              <Image
                src={AFTER_IMAGE.src}
                alt={AFTER_IMAGE.alt}
                fill
                className="object-cover"
                draggable={false}
              />
              <div className="absolute bottom-4 right-4 bg-sage text-white text-xs font-mono font-semibold px-3 py-1.5 rounded-full tracking-wider uppercase">
                Кейін
              </div>
            </div>

            {/* BEFORE image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="absolute inset-0" style={{ width: `${100 / (sliderPos / 100)}%` }}>
                <Image
                  src={BEFORE_IMAGE.src}
                  alt={BEFORE_IMAGE.alt}
                  fill
                  className="object-cover"
                  draggable={false}
                />
              </div>
              <div className="absolute bottom-4 left-4 bg-charcoal text-cream text-xs font-mono font-semibold px-3 py-1.5 rounded-full tracking-wider uppercase">
                Дейін
              </div>
            </div>

            {/* Divider */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              {/* Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-sage/30">
                <svg className="w-5 h-5 text-charcoal" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                  <path d="M15.41 7.41L10.83 12l4.58 4.59L14 18l-6-6 6-6 1.41 1.41z" />
                </svg>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-charcoal-light font-mono mt-4">
            ← Сырғытып салыстырыңыз →
          </p>
        </div>
      </div>
    </section>
  );
}
