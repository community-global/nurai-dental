"use client";

import { useInView } from "react-intersection-observer";
import { SERVICES } from "@/lib/constants";

const CATEGORIES = ["Барлығы", "Терапия", "Хирургия", "Гигиена", "Ортодонтия", "Протездеу", "Эстетика", "Балалар"];

export default function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-20 lg:py-32 bg-cream" ref={ref}>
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
          <p className="section-eyebrow">Қызметтер</p>
          <h2 className="section-title max-w-2xl">
            Толық спектрлі стоматологиялық{" "}
            <em className="italic text-sage-dark">көмек</em>
          </h2>
          <p className="mt-4 text-charcoal-light max-w-lg">
            Профилактикадан күрделі емдеуге дейін — барлығы бір орында, заманауи деңгейде.
          </p>
        </div>

        {/* Services grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.7s ease 0.2s",
          }}
        >
          {SERVICES.map((service, i) => (
            <div
              key={service.name}
              className="group flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-ivory-dark/50 hover:border-sage/50 hover:bg-ivory transition-all duration-200"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: `opacity 0.5s ease ${80 * i}ms, transform 0.5s ease ${80 * i}ms`,
              }}
            >
              <div>
                <div className="font-body font-medium text-sm text-charcoal">{service.name}</div>
                <div className="text-xs text-charcoal-light mt-0.5 font-mono">{service.category}</div>
              </div>
              <div className="w-7 h-7 rounded-full bg-ivory flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-all duration-300 flex-shrink-0 ml-3">
                <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Marquee ticker */}
        <div className="mt-16 overflow-hidden border-y border-ivory-dark/50 py-4">
          <div className="flex gap-8 animate-[marquee_25s_linear_infinite]">
            {[...SERVICES, ...SERVICES].map((s, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-sm font-mono text-charcoal-light flex items-center gap-3"
              >
                <span className="text-sage">✦</span>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
