export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-muted py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-xl font-bold tracking-tight text-foreground">Forma</div>
          <p className="text-sm text-muted-foreground">Product-Focused Web Studio.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <button onClick={() => scrollTo("work")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-work">Work</button>
          <button onClick={() => scrollTo("services")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-services">Services</button>
          <button onClick={() => scrollTo("process")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-process">Process</button>
          <button onClick={() => scrollTo("contact")} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-contact">Contact</button>
        </div>
      </div>
    </footer>
  );
}
