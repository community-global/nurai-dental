"use client";

import { useInView } from "react-intersection-observer";
import { PRICING, WA_BASE } from "@/lib/constants";

export default function PricingSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-charcoal" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12 text-cream"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="font-mono text-xs tracking-[0.2em] text-sage uppercase mb-4">Бағалар</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Айқын әрі қолжетімді{" "}
            <em className="italic text-sage-light">баға саясаты</em>
          </h2>
          <p className="mt-4 text-cream/60 max-w-md">
            Жасырын төлемдер жоқ. Нақты бағаны WhatsApp арқылы тез біле аласыз.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRICING.map((item, i) => (
            <div
              key={item.service}
              className={`relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                item.badge
                  ? "bg-sage text-white"
                  : item.isFree
                  ? "bg-white/5 border border-white/10 text-cream"
                  : "bg-white/5 border border-white/10 text-cream"
              }`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(30px)",
                transition: `opacity 0.6s ease ${100 + i * 80}ms, transform 0.6s ease ${100 + i * 80}ms`,
              }}
            >
              {item.badge && (
                <span className="absolute -top-3 left-6 bg-gold text-white text-[10px] font-mono font-semibold px-3 py-1 rounded-full tracking-widest uppercase">
                  {item.badge}
                </span>
              )}

              <div
                className={`text-xs font-mono tracking-wider uppercase mb-2 ${
                  item.badge ? "text-white/70" : "text-cream/50"
                }`}
              >
                {item.subtitle}
              </div>

              <h3
                className={`font-display text-xl font-medium mb-4 ${
                  item.badge ? "text-white" : "text-cream"
                }`}
              >
                {item.service}
              </h3>

              <div
                className={`font-display text-3xl font-light mb-6 ${
                  item.isFree ? "text-sage-light" : item.badge ? "text-white" : "text-cream"
                }`}
              >
                {item.price}
              </div>

              <a
                href={WA_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm font-medium rounded-full px-4 py-2 transition-all duration-200 hover:scale-[1.02] ${
                  item.badge
                    ? "bg-white text-sage hover:bg-cream"
                    : "bg-white/10 text-cream hover:bg-white/20 border border-white/20"
                }`}
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp-та сұрау
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p
          className="mt-8 text-center text-sm text-cream/40 font-mono"
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.7s ease 0.6s",
          }}
        >
          * Нақты баға тексеруден кейін белгіленеді
        </p>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
