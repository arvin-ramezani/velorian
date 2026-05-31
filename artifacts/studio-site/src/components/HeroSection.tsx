import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, LayoutDashboard, Settings, User } from "lucide-react";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">
            PRODUCT-FOCUSED WEB STUDIO
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground">
            Building digital products people actually enjoy using.
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
            We design and build scalable web platforms, SaaS products, and internal systems with strong UX foundations and reliable engineering.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
              onClick={() => scrollTo("contact")}
              data-testid="button-book-discovery"
            >
              Book Discovery Call
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8"
              onClick={() => scrollTo("work")}
              data-testid="button-view-work"
            >
              View Work
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          {/* Glow — only in dark mode */}
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full dark:block hidden" />
          {/* Dashboard mockup */}
          <div className="relative bg-card rounded-xl border border-border overflow-hidden shadow-[var(--shadow-elevated)] aspect-[4/3] flex flex-col">
            {/* Top Bar */}
            <div className="h-12 border-b border-border flex items-center justify-between px-4 bg-muted">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-48 h-6 bg-background rounded-md border border-border flex items-center px-2">
                  <span className="text-[10px]">Search...</span>
                </div>
                <User className="w-4 h-4" />
              </div>
            </div>
            {/* Dashboard Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div className="w-16 border-r border-border bg-muted flex flex-col items-center py-4 gap-6 text-muted-foreground">
                <LayoutDashboard className="w-5 h-5 text-primary" />
                <BarChart3 className="w-5 h-5" />
                <Settings className="w-5 h-5 mt-auto" />
              </div>
              {/* Main Content */}
              <div className="flex-1 p-6 space-y-6 overflow-hidden bg-background">
                <div className="flex gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex-1 p-4 rounded-lg bg-card border border-border shadow-[var(--shadow-card)]">
                      <div className="w-8 h-8 rounded bg-primary/10 mb-3" />
                      <div className="w-1/2 h-3 bg-muted rounded mb-2" />
                      <div className="w-3/4 h-5 bg-muted rounded" />
                    </div>
                  ))}
                </div>
                <div className="flex-1 rounded-lg bg-card border border-border shadow-[var(--shadow-card)] p-4 flex flex-col">
                  <div className="w-1/4 h-4 bg-muted rounded mb-4" />
                  <div className="flex-1 relative border-b border-l border-border/50">
                    <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
                      <path d="M0,40 Q20,35 40,20 T70,15 T100,5" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M0,40 Q20,35 40,20 T70,15 T100,5 L100,50 L0,50 Z" fill="url(#hero-grad)" opacity="0.15" />
                      <defs>
                        <linearGradient id="hero-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(var(--primary))" />
                          <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
