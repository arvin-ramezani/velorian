"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { useRouter, usePathname } from "@/navigation";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations();
  const locale = useLocale();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const switchLocale = (next: "en" | "fa") => {
    router.replace(pathname, { locale: next });
  };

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
          {(["work", "services", "process"] as const).map((key) => (
            <button
              key={key}
              onClick={() => scrollTo(key)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Locale switcher */}
          <div className="flex items-center border border-border rounded-md overflow-hidden text-xs h-9">
            {(["en", "fa"] as const).map((code) => (
              <button
                key={code}
                onClick={() => switchLocale(code)}
                className={`px-2.5 h-full transition-colors font-medium uppercase ${
                  locale === code
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <Button
            onClick={() => scrollTo("contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {t("nav.bookCall")}
          </Button>
        </div>
      </div>
    </nav>
  );
}
