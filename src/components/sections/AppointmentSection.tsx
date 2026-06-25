"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { WA_BASE, WA_BOOKING, PHONE_HREF, PHONE_NUMBER } from "@/lib/constants";

const SERVICES_LIST = [
  "Консультация",
  "Кариес емдеу",
  "Кәсіби тазалау",
  "Каналдарды емдеу",
  "Протездеу",
  "Басқа",
];

export default function AppointmentSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    comment: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    const msg = `Жаңа жазылу
Аты: ${form.name}
Телефон: ${form.phone}
Қызмет: ${form.service || "—"}
Күні: ${form.date || "—"}
Комментарий: ${form.comment || "—"}`;

    window.open(
      `${WA_BASE}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  return (
    <section id="appointment" className="py-20 lg:py-32 bg-cream" ref={ref}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-10 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="section-eyebrow">Онлайн жазылу</p>
          <h2 className="section-title">
            Қабылдауға{" "}
            <em className="italic text-sage-dark">жазылу</em>
          </h2>
          <p className="mt-4 text-charcoal-light text-sm">
            Форманы толтырыңыз — біз сізге жақын арада хабарласамыз.
          </p>
        </div>

        {/* Form */}
        <div
          className="bg-white rounded-3xl p-8 border border-ivory-dark/50 shadow-sm"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(30px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="font-display text-2xl font-medium text-charcoal mb-2">
                Сәтті жіберілді!
              </h3>
              <p className="text-charcoal-light text-sm mb-6">
                WhatsApp ашылды. Сізге жақын арада хабарласамыз.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline text-sm"
              >
                Жаңа өтінім
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1.5 tracking-wide">
                    Аты-жөніңіз *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Аты-жөніңіз"
                    required
                    className="w-full bg-ivory rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-light/50 border border-ivory-dark/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1.5 tracking-wide">
                    Телефон нөмірі *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+7 700 000 0000"
                    required
                    className="w-full bg-ivory rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-light/50 border border-ivory-dark/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/30 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1.5 tracking-wide">
                    Қызмет
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-ivory rounded-xl px-4 py-3 text-sm text-charcoal border border-ivory-dark/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/30 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Таңдаңыз</option>
                    {SERVICES_LIST.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-charcoal-light mb-1.5 tracking-wide">
                    Қалаулы күн
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-ivory rounded-xl px-4 py-3 text-sm text-charcoal border border-ivory-dark/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/30 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-charcoal-light mb-1.5 tracking-wide">
                  Комментарий
                </label>
                <textarea
                  name="comment"
                  value={form.comment}
                  onChange={handleChange}
                  placeholder="Қосымша ақпарат..."
                  rows={3}
                  className="w-full bg-ivory rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-light/50 border border-ivory-dark/50 focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/30 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={!form.name || !form.phone}
                  className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Жазылу
                </button>
                <a
                  href={WA_BOOKING}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex-1 justify-center"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp арқылы
                </a>
              </div>

              <p className="text-center text-xs text-charcoal-light/60 font-mono pt-2">
                * Деректеріңіз үшінші тараппен бөлісілмейді
              </p>
            </div>
          )}
        </div>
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
