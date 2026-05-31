const steps = [
  { num: "1", title: "Discovery", desc: "Understand goals and constraints." },
  { num: "2", title: "Strategy", desc: "Define product and technical direction." },
  { num: "3", title: "UX & System Design", desc: "Design flows, interfaces, and architecture." },
  { num: "4", title: "Development", desc: "Build reliable, scalable software." },
  { num: "5", title: "Launch & Iteration", desc: "Deploy, improve, and support." },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-20 text-center">How we work</h2>

      <div className="relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-border" />
        <div className="grid md:grid-cols-5 gap-8 relative">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col gap-4 md:items-start group">
              <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary font-mono text-sm z-10 transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground shadow-[var(--shadow-card)]">
                0{step.num}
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
