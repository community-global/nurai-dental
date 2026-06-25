"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-ivory" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="section-eyebrow">FAQ</p>
          <h2 className="section-title">
            Жиі қойылатын{" "}
            <em className="italic text-sage-dark">сұрақтар</em>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-ivory-dark/50 overflow-hidden"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: `opacity 0.5s ease ${100 + i * 80}ms, transform 0.5s ease ${100 + i * 80}ms`,
              }}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-ivory/50 transition-colors"
              >
                <span className="font-body font-medium text-charcoal pr-4">
                  {item.question}
                </span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full border border-sage/30 flex items-center justify-center transition-all duration-300 ${
                    openIndex === i ? "bg-sage border-sage rotate-45" : "bg-transparent"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 transition-colors ${openIndex === i ? "text-white" : "text-sage"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-48" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm text-charcoal-light leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
