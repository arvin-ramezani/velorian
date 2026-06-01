import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export function CtaSection() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8 p-12 lg:p-20 rounded-3xl bg-card border border-border relative overflow-hidden shadow-[var(--shadow-elevated)]">
        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight relative z-10">
          {t.cta.headline}
        </h2>
        <p className="text-xl text-muted-foreground relative z-10">
          {t.cta.description}
        </p>
        <div className="pt-4 relative z-10">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-lg"
            onClick={() => scrollTo("contact")}
            data-testid="button-start-conversation"
          >
            {t.cta.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
