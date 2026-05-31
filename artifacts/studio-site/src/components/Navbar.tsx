import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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
          <button
            onClick={() => scrollTo("work")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-work"
          >
            Work
          </button>
          <button
            onClick={() => scrollTo("services")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-services"
          >
            Services
          </button>
          <button
            onClick={() => scrollTo("process")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-process"
          >
            Process
          </button>
        </div>

        <div className="flex items-center gap-3">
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
            Book a Call
          </Button>
        </div>
      </div>
    </nav>
  );
}
