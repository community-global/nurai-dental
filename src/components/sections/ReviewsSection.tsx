"use client";

import { useInView } from "react-intersection-observer";
import { REVIEWS } from "@/lib/constants";

export default function ReviewsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="reviews" className="py-20 lg:py-32 bg-cream" ref={ref}>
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
          <p className="section-eyebrow">Пікірлер</p>
          <h2 className="section-title max-w-xl">
            Пациенттеріміз{" "}
            <em className="italic text-sage-dark">не дейді</em>
          </h2>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVIEWS.map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-ivory-dark/50 hover:shadow-md transition-shadow duration-300 flex flex-col"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(30px)",
                transition: `opacity 0.6s ease ${100 + i * 100}ms, transform 0.6s ease ${100 + i * 100}ms`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-gold" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-display text-xl font-light italic text-charcoal leading-relaxed flex-1 mb-6">
                «{review.text}»
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center text-sage font-display font-medium text-lg">
                  {review.author[0]}
                </div>
                <div>
                  <div className="font-medium text-sm text-charcoal">{review.author}</div>
                  <div className="text-xs text-charcoal-light font-mono">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate rating badge */}
        <div
          className="mt-12 flex items-center justify-center gap-6"
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.7s ease 0.5s",
          }}
        >
          <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 border border-ivory-dark/50">
            <div>
              <div className="font-display text-4xl font-light text-charcoal">4.9</div>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-gold" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="w-px h-12 bg-ivory-dark" />
            <div>
              <div className="text-sm font-medium text-charcoal">127+ пікір</div>
              <div className="text-xs text-charcoal-light font-mono">Google Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
