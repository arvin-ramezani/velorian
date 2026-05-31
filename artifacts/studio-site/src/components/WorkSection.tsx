export function WorkSection() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-20">Selected Work</h2>

      <div className="space-y-32">
        {/* Case Study 1 — Logistics */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="text-sm font-medium tracking-wider text-primary uppercase">Enterprise SaaS</div>
            <h3 className="text-3xl lg:text-4xl font-bold">Logistics Operations Platform</h3>
            <div className="space-y-4 text-muted-foreground">
              <p><strong className="text-foreground">Challenge:</strong> Fragmented tracking across 12+ carrier integrations</p>
              <p><strong className="text-foreground">Outcome:</strong> Unified platform reduced ops overhead by 60%</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 bg-muted border border-border rounded-xl p-6 aspect-video flex flex-col gap-4 overflow-hidden relative group shadow-[var(--shadow-card)]">
            <div className="flex justify-between items-center border-b border-border pb-4">
              <div className="h-5 w-32 bg-card rounded" />
              <div className="h-5 w-20 bg-primary/15 border border-primary/20 rounded text-primary text-xs flex items-center justify-center font-medium">Active</div>
            </div>
            <div className="flex-1 flex gap-4">
              <div className="w-1/3 flex flex-col gap-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-12 bg-card rounded flex items-center px-3 border border-border shadow-[var(--shadow-card)]">
                    <div className="h-2 w-16 bg-muted-foreground/20 rounded" />
                  </div>
                ))}
              </div>
              <div className="flex-1 bg-card rounded border border-border relative overflow-hidden">
                {/* Dot grid — dark mode uses white dots, light uses dark dots */}
                <div
                  className="absolute inset-0 opacity-10 dark:block hidden"
                  style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}
                />
                <div
                  className="absolute inset-0 opacity-5 block dark:hidden"
                  style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '20px 20px' }}
                />
                <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-primary rounded-full ring-4 ring-primary/20" />
                <div className="absolute top-1/3 left-2/3 w-3 h-3 bg-primary rounded-full ring-4 ring-primary/20" />
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="25%" y1="50%" x2="66%" y2="33%" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study 2 — Healthcare */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-muted border border-border rounded-xl p-6 aspect-video flex flex-col gap-4 overflow-hidden relative shadow-[var(--shadow-card)]">
            <div className="flex gap-2 mb-2 overflow-hidden">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-16 w-24 bg-card rounded shrink-0 border border-border flex flex-col justify-center items-center gap-1 shadow-[var(--shadow-card)]">
                  <div className="h-2 w-8 bg-muted-foreground/20 rounded" />
                  <div className="h-2 w-12 bg-primary/40 rounded" />
                </div>
              ))}
            </div>
            <div className="flex-1 flex gap-4">
              <div className="flex-1 grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-card rounded border border-border p-4 flex flex-col gap-3 shadow-[var(--shadow-card)]">
                    <div className="flex gap-3 items-center">
                      <div className="w-8 h-8 rounded-full bg-muted border border-border" />
                      <div className="h-3 w-20 bg-muted-foreground/20 rounded" />
                    </div>
                    <div className="h-2 w-full bg-muted-foreground/15 rounded" />
                    <div className="h-2 w-2/3 bg-muted-foreground/10 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-sm font-medium tracking-wider text-primary uppercase">Health Tech</div>
            <h3 className="text-3xl lg:text-4xl font-bold">Healthcare Management Dashboard</h3>
            <div className="space-y-4 text-muted-foreground">
              <p><strong className="text-foreground">Challenge:</strong> Clinical staff navigating 3 separate legacy systems</p>
              <p><strong className="text-foreground">Outcome:</strong> Single platform, 40% reduction in administrative time</p>
            </div>
          </div>
        </div>

        {/* Case Study 3 — Analytics */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="text-sm font-medium tracking-wider text-primary uppercase">B2B SaaS</div>
            <h3 className="text-3xl lg:text-4xl font-bold">B2B SaaS Analytics Suite</h3>
            <div className="space-y-4 text-muted-foreground">
              <p><strong className="text-foreground">Challenge:</strong> No visibility into product usage and revenue attribution</p>
              <p><strong className="text-foreground">Outcome:</strong> Real-time funnel and cohort views for product decisions</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 bg-muted border border-border rounded-xl p-6 aspect-video flex flex-col gap-4 overflow-hidden relative shadow-[var(--shadow-card)]">
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex-1 h-20 bg-card rounded border border-border p-3 flex flex-col justify-between shadow-[var(--shadow-card)]">
                  <div className="h-2 w-16 bg-muted-foreground/20 rounded" />
                  <div className="h-5 w-24 bg-primary/70 rounded" />
                </div>
              ))}
            </div>
            <div className="flex-1 bg-card rounded border border-border p-4 flex flex-col gap-2 shadow-[var(--shadow-card)]">
              <div className="h-3 w-32 bg-muted-foreground/20 rounded mb-2" />
              <div className="flex-1 flex items-end gap-2 px-8">
                <div className="w-1/5 bg-primary/20 h-full rounded-t" />
                <div className="w-1/5 bg-primary/35 h-4/5 rounded-t" />
                <div className="w-1/5 bg-primary/55 h-3/5 rounded-t" />
                <div className="w-1/5 bg-primary/75 h-2/5 rounded-t" />
                <div className="w-1/5 bg-primary h-1/5 rounded-t" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
