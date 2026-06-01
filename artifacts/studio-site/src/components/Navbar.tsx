import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/i18n/translations";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const locales: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "fa", label: "FA" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-[12px] border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight text-foreground">Forma</div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo("work")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-work"
          >
            {t.nav.work}
          </button>
          <button
            onClick={() => scrollTo("services")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-services"
          >
            {t.nav.services}
          </button>
          <button
            onClick={() => scrollTo("process")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-process"
          >
            {t.nav.process}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div className="flex items-center border border-border rounded-md overflow-hidden text-xs h-9" data-testid="language-switcher">
            {locales.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLocale(code)}
                data-testid={`button-locale-${code}`}
                className={`px-2.5 h-full transition-colors font-medium ${
                  locale === code
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            data-testid="button-toggle-theme"
            className="w-9 h-9 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Button
            onClick={() => scrollTo("contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            data-testid="button-book-call"
          >
            {t.nav.bookCall}
          </Button>
        </div>
      </div>
    </nav>
  );
}
