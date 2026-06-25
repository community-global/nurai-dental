import Link from "next/link";
import { PHONE_NUMBER, PHONE_HREF, WA_BASE, ADDRESS, HOURS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white text-xs font-display font-semibold">
                N
              </div>
              <span className="font-display text-lg font-medium text-cream tracking-wide">
                Nurai Dental
              </span>
            </div>
            <p className="text-sm leading-relaxed text-cream/60 max-w-xs">
              Сіздің сау және әдемі күлкіңіз — біздің басты мақсатымыз.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-sage uppercase mb-5">
              Бөлімдер
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Қызметтер", href: "#services" },
                { label: "Бағалар", href: "#pricing" },
                { label: "Галерея", href: "#gallery" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-sage uppercase mb-5">
              Байланыс
            </h3>
            <ul className="space-y-3">
              <li className="text-sm text-cream/60">{ADDRESS}</li>
              <li>
                <a
                  href={PHONE_HREF}
                  className="text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="text-sm text-cream/60">{HOURS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            © {currentYear} Nurai Dental Clinic. Барлық құқықтар қорғалған.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="text-xs text-cream/40 hover:text-cream/70 transition-colors"
            >
              Құпиялылық саясаты
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
