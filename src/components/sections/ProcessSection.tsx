"use client";

import { useInView } from "react-intersection-observer";
import { STEPS } from "@/lib/constants";

export default function ProcessSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 lg:py-32 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="section-eyebrow">Емделу жолы</p>
          <h2 className="section-title max-w-xl">
            Бірінші қоңыраудан{" "}
            <em className="italic text-sage-dark">сау күлкіге дейін</em>
          </h2>
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden lg:block absolute top-[2.5rem] left-[calc(10%+20px)] right-[calc(10%+20px)] h-px bg-ivory-dark" />

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 lg:gap-4">
            {STEPS.map((step, i) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center sm:items-center text-center sm:text-center"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateY(30px)",
                  transition: `opacity 0.6s ease ${100 + i * 100}ms, transform 0.6s ease ${100 + i * 100}ms`,
                }}
              >
                {/* Step number circle */}
                <div className="relative z-10 w-[4.5rem] h-[4.5rem] rounded-full bg-white border-2 border-sage/30 flex items-center justify-center mb-4 group hover:border-sage hover:bg-sage hover:text-white transition-all duration-300">
                  <span className="font-display text-xl font-light text-sage group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-medium text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-charcoal-light leading-relaxed max-w-[140px]">
                  {step.description}
                </p>

                {/* Mobile connector */}
                {i < STEPS.length - 1 && (
                  <div className="sm:hidden w-px h-6 bg-ivory-dark mt-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
