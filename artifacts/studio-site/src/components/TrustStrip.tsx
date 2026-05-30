import React from "react";

const items = [
  "UX-Driven Design",
  "Scalable Architecture",
  "SaaS MVP Development",
  "Internal Platforms",
  "Modern Web Applications",
];

export function TrustStrip() {
  return (
    <div className="w-full border-y border-border/50 bg-[#111827] py-6 overflow-hidden flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="text-sm font-medium tracking-widest text-muted-foreground uppercase px-8">
              {item}
            </span>
            <span className="text-primary/50">·</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
