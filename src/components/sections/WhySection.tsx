"use client";

import { useInView } from "react-intersection-observer";
import { FEATURES } from "@/lib/constants";

export default function WhySection() {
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
          <p className="section-eyebrow">Неге Nurai?</p>
          <h2 className="section-title max-w-2xl">
            Сенімді емдеудің әр бөлшегі{" "}
            <em className="italic text-sage-dark">ойластырылған</em>
          </h2>
          <p className="mt-4 text-charcoal-light max-w-xl leading-relaxed">
            Біз тек тістерді емдеп қана қоймай, әрбір пациентке жайлы әрі қауіпсіз тәжірибе
            сыйлаймыз.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-6 border border-ivory-dark/50 hover:border-sage/40 hover:shadow-lg transition-all duration-300"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(30px)",
                transition: `opacity 0.6s ease ${100 + i * 80}ms, transform 0.6s ease ${100 + i * 80}ms, box-shadow 0.3s ease, border-color 0.3s ease`,
              }}
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-medium text-charcoal mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-charcoal-light leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
