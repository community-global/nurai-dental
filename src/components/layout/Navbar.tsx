"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_ITEMS, WA_BASE } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"kz" | "ru">("kz");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-ivory-dark/30"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav("#home")}
              className="flex items-center gap-2 group"
              aria-label="Басты бетке оралу"
            >
              <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white text-xs font-display font-semibold group-hover:bg-sage-dark transition-colors">
                N
              </div>
              <span className="font-display text-lg font-medium text-charcoal tracking-wide">
                Nurai Dental
              </span>
            </button>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNav(item.href)}
                    className="nav-link text-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language Switcher */}
              <div className="flex items-center gap-1 text-xs font-mono font-medium">
                <button
                  onClick={() => setLang("kz")}
                  className={`px-2 py-1 rounded transition-colors ${
                    lang === "kz"
                      ? "text-charcoal font-semibold"
                      : "text-charcoal-light hover:text-charcoal"
                  }`}
                >
                  KZ
                </button>
                <span className="text-ivory-dark">|</span>
                <button
                  onClick={() => setLang("ru")}
                  className={`px-2 py-1 rounded transition-colors ${
                    lang === "ru"
                      ? "text-charcoal font-semibold"
                      : "text-charcoal-light hover:text-charcoal"
                  }`}
                >
                  RU
                </button>
              </div>

              <a
                href={WA_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-xs"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-ivory transition-colors"
              aria-label={menuOpen ? "Мәзірді жабу" : "Мәзірді ашу"}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-charcoal transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-[7px]" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-charcoal transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-charcoal transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-ivory-dark/30 px-4 pb-6 pt-4">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNav(item.href)}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-charcoal hover:text-sage hover:bg-ivory rounded-xl transition-all"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-ivory-dark/30 flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs font-mono font-medium">
                <button
                  onClick={() => setLang("kz")}
                  className={lang === "kz" ? "text-charcoal font-semibold" : "text-charcoal-light"}
                >
                  KZ
                </button>
                <span className="text-ivory-dark mx-1">|</span>
                <button
                  onClick={() => setLang("ru")}
                  className={lang === "ru" ? "text-charcoal font-semibold" : "text-charcoal-light"}
                >
                  RU
                </button>
              </div>
              <a
                href={WA_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-xs flex-1 justify-center"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
