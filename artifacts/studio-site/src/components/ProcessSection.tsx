"use client";

import { useTranslations } from "next-intl";

type Step = { num: string; title: string; desc: string };

export function ProcessSection() {
  const t = useTranslations();
  const steps = t.raw("process.steps") as Step[];

  return (
    <section id="process" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-20 text-center">
        {t("process.title")}
      </h2>
      <div className="relative">
        <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-border" />
        <div className="grid md:grid-cols-5 gap-8 relative">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col gap-4 md:items-start group">
              <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary font-mono text-sm z-10 transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground shadow-[var(--shadow-card)]">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
