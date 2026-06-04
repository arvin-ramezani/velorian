"use client";

import { useTranslations } from "next-intl";

type ServiceItem = { num: string; title: string; desc: string };

export function ServicesSection() {
  const t = useTranslations();
  const items = t.raw("services.items") as ServiceItem[];

  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-16">
        {t("services.title")}
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((service, i) => (
          <div
            key={i}
            className="group bg-card border border-border p-10 rounded-2xl transition-all duration-200 hover:border-primary/40 hover:-translate-y-1 shadow-[var(--shadow-card)]"
          >
            <div className="text-sm font-mono text-primary mb-6">{service.num}</div>
            <h3 className="text-2xl font-semibold mb-4 text-foreground">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
