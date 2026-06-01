function Bone({ className = "" }: { className?: string }) {
  return <div className={`skeleton-bone rounded-md ${className}`} />;
}

function NavSkeleton() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-8 border-b border-border/30">
      <Bone className="w-16 h-5" />
      <div className="hidden md:flex items-center gap-8">
        <Bone className="w-10 h-4" />
        <Bone className="w-16 h-4" />
        <Bone className="w-20 h-4" />
      </div>
      <div className="flex items-center gap-2">
        <Bone className="w-16 h-8 rounded-md" />
        <Bone className="w-9 h-9 rounded-md" />
        <Bone className="w-28 h-9 rounded-lg" />
      </div>
    </div>
  );
}

function HeroSkeleton() {
  return (
    <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <div className="space-y-8">
          <Bone className="w-52 h-6 rounded-full" />
          <div className="space-y-3">
            <Bone className="w-full h-16 rounded-lg" />
            <Bone className="w-5/6 h-16 rounded-lg" />
            <Bone className="w-3/4 h-16 rounded-lg" />
          </div>
          <div className="space-y-3">
            <Bone className="w-full h-4" />
            <Bone className="w-5/6 h-4" />
            <Bone className="w-2/3 h-4" />
          </div>
          <div className="flex gap-4">
            <Bone className="w-44 h-12 rounded-lg" />
            <Bone className="w-36 h-12 rounded-lg" />
          </div>
        </div>

        {/* Right — dashboard mockup outline */}
        <div className="rounded-xl border border-border overflow-hidden aspect-[4/3] flex flex-col skeleton-bone">
          {/* Top bar */}
          <div className="h-12 border-b border-border/40 flex items-center gap-2 px-4 bg-muted/50">
            <div className="w-3 h-3 rounded-full bg-border/60" />
            <div className="w-3 h-3 rounded-full bg-border/60" />
            <div className="w-3 h-3 rounded-full bg-border/60" />
          </div>
          <div className="flex flex-1">
            <div className="w-16 border-e border-border/30 bg-muted/30" />
            <div className="flex-1 p-6 space-y-5">
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex-1 h-24 rounded-lg border border-border/30 bg-muted/40" />
                ))}
              </div>
              <div className="flex-1 rounded-lg h-28 border border-border/30 bg-muted/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSkeleton() {
  return (
    <div className="w-full border-y border-border/30 bg-muted/50 py-6 flex items-center justify-center gap-12 px-8 overflow-hidden">
      {[120, 96, 140, 80, 128].map((w, i) => (
        <Bone key={i} className={`h-3 shrink-0`} style={{ width: w }} />
      ))}
    </div>
  );
}

function ServicesSkeleton() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <Bone className="w-48 h-10 mb-16 rounded-lg" />
      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="border border-border/30 p-10 rounded-2xl space-y-5 skeleton-bone">
            <Bone className="w-6 h-4" />
            <Bone className="w-3/4 h-7 rounded-lg" />
            <div className="space-y-2">
              <Bone className="w-full h-4" />
              <Bone className="w-5/6 h-4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WorkSkeleton() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto space-y-32">
      <Bone className="w-56 h-10 rounded-lg" />
      {[1, 2, 3].map(i => (
        <div key={i} className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-5 order-2 lg:order-1">
            <Bone className="w-28 h-4" />
            <Bone className="w-3/4 h-10 rounded-lg" />
            <Bone className="w-full h-4" />
            <Bone className="w-5/6 h-4" />
          </div>
          <div className="order-1 lg:order-2 rounded-xl border border-border/30 aspect-video skeleton-bone" />
        </div>
      ))}
    </section>
  );
}

function ProcessSkeleton() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex justify-center mb-20">
        <Bone className="w-48 h-10 rounded-lg" />
      </div>
      <div className="grid md:grid-cols-5 gap-8">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="space-y-4">
            <Bone className="w-12 h-12 rounded-full" />
            <Bone className="w-3/4 h-5 rounded" />
            <Bone className="w-full h-4" />
            <Bone className="w-2/3 h-4" />
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaSkeleton() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center p-12 lg:p-20 rounded-3xl border border-border/30 skeleton-bone space-y-6">
        <Bone className="w-3/4 h-12 mx-auto rounded-lg" />
        <Bone className="w-1/2 h-6 mx-auto rounded" />
        <Bone className="w-44 h-14 mx-auto rounded-xl" />
      </div>
    </section>
  );
}

function ContactSkeleton() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <Bone className="w-3/4 h-12 rounded-lg" />
          <Bone className="w-full h-4" />
          <Bone className="w-5/6 h-4" />
        </div>
        <div className="border border-border/30 p-8 rounded-2xl space-y-6 skeleton-bone">
          <div className="grid sm:grid-cols-2 gap-6">
            <Bone className="h-10 rounded-md" />
            <Bone className="h-10 rounded-md" />
          </div>
          <Bone className="h-10 rounded-md" />
          <div className="grid sm:grid-cols-2 gap-6">
            <Bone className="h-10 rounded-md" />
            <Bone className="h-10 rounded-md" />
          </div>
          <Bone className="h-28 rounded-md" />
          <Bone className="h-12 rounded-md" />
        </div>
      </div>
    </section>
  );
}

function FooterSkeleton() {
  return (
    <footer className="border-t border-border/30 bg-muted/50 py-12 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="space-y-2">
          <Bone className="w-16 h-5" />
          <Bone className="w-40 h-4" />
        </div>
        <div className="flex gap-6">
          {[1, 2, 3, 4].map(i => <Bone key={i} className="w-14 h-4" />)}
        </div>
      </div>
    </footer>
  );
}

export function PageSkeleton({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] bg-background overflow-hidden transition-opacity duration-500 pointer-events-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div className="overflow-y-hidden h-full">
        <NavSkeleton />
        <HeroSkeleton />
        <TrustSkeleton />
        <ServicesSkeleton />
        <WorkSkeleton />
        <ProcessSkeleton />
        <CtaSkeleton />
        <ContactSkeleton />
        <FooterSkeleton />
      </div>
    </div>
  );
}
