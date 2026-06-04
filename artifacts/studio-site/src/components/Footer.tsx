"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-muted py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2 max-w-xs">
          <div className="text-xl font-bold tracking-tight text-foreground">Forma</div>
          <p className="text-sm text-muted-foreground">{t("footer.tagline")}</p>
          <p className="text-xs text-muted-foreground/70 mt-1">{t("footer.description")}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {(["work", "services", "process", "contact"] as const).map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t(`footer.nav.${key}`)}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} Forma. {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
