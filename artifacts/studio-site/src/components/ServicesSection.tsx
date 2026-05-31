const services = [
  {
    num: "01",
    title: "SaaS MVP Development",
    desc: "Launch scalable products without overbuilding. We focus on core mechanics to validate your product."
  },
  {
    num: "02",
    title: "Business Platform Modernization",
    desc: "Replace outdated systems with modern workflows, increasing efficiency and reducing technical debt."
  },
  {
    num: "03",
    title: "Internal Tools & Dashboards",
    desc: "Improve operations with custom business software tailored exactly to how your team works."
  },
  {
    num: "04",
    title: "UX-Focused Frontend Systems",
    desc: "Interfaces designed for usability, clarity, and growth, bridging the gap between design and engineering."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-16">What we build</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="group bg-card border border-border p-10 rounded-2xl transition-all duration-200 hover:border-primary/40 hover:-translate-y-1 shadow-[var(--shadow-card)]"
            data-testid={`card-service-${i}`}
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
