"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_IMAGE, WA_BASE, WA_BOOKING } from "@/lib/constants";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToAppointment = () => {
    const el = document.querySelector("#appointment");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream pt-16"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-ivory to-transparent opacity-60" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-sage/5 blur-3xl"
          style={{ transform: "translate(-30%, 30%)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-4rem)] py-12 lg:py-0">
          {/* Left content */}
          <div
            className="flex flex-col gap-6 lg:gap-8 order-2 lg:order-1"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(30px)",
              transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
            }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <div className="w-8 h-px bg-sage" />
              <span className="font-mono text-xs tracking-[0.25em] text-sage uppercase">
                Заманауи стоматология • Алматы
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.05] text-charcoal">
                Nurai
                <br />
                <em className="italic text-sage-dark">Dental</em>
                <br />
                Clinic
              </h1>
            </div>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-charcoal-light leading-relaxed max-w-md font-body">
              Сіздің сау және әдемі күлкіңіз — біздің басты мақсатымыз. Заманауи жабдықтар,
              тәжірибелі мамандар және әрбір пациентке жеке көзқарас.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <button onClick={scrollToAppointment} className="btn-primary">
                Онлайн жазылу
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <a
                href={WA_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {[
                "Заманауи стоматология",
                "Жеке тәсіл",
                "Қауіпсіз емдеу",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-xs text-charcoal-light font-mono"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block" />
                  {badge}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 pt-2">
              <div>
                <div className="font-display text-3xl font-light text-charcoal">4.9</div>
                <div className="text-xs font-mono text-charcoal-light mt-0.5">Пациенттер рейтингі</div>
                <div className="flex gap-0.5 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 text-gold" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div className="w-px h-10 bg-ivory-dark" />
              <div>
                <div className="font-display text-3xl font-light text-charcoal">09–19</div>
                <div className="text-xs font-mono text-charcoal-light mt-0.5">Күн сайын қабылдау</div>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div
            className="relative order-1 lg:order-2 h-64 sm:h-80 lg:h-auto"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(20px)",
              transition: "opacity 1s ease 0.4s, transform 1s ease 0.4s",
            }}
          >
            <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:left-8 overflow-hidden rounded-3xl">
              <Image
                src={HERO_IMAGE}
                alt="Nurai Dental Clinic — заманауи стоматология"
                width={600}
                height={900}
                priority
                className="w-full h-full object-cover object-center"
                style={{ aspectRatio: "2/3" }}
              />
              {/* Address badge */}
              <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-sage flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span className="text-xs font-mono text-charcoal">Қошмамбет, Дихан 122/1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-charcoal/30">
        <div className="w-px h-10 bg-current animate-pulse" />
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
