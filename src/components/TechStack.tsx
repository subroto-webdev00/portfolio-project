import type { CSSProperties } from "react";

const CATEGORIES = [
  {
    icon: "⚙",
    color: "#38BDF8",
    name: "Languages",
    techs: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    icon: "⚡",
    color: "#6869E8",
    name: "Frameworks",
    techs: ["FastAPI", "Django", "Node.js", "Express.js"],
  },
  {
    icon: "🗄",
    color: "#8B5CF6",
    name: "Databases",
    techs: ["PostgreSQL", "MongoDB", "Redis", "MySQL"],
  },
  {
    icon: "☁",
    color: "#38BDF8",
    name: "DevOps & Cloud",
    techs: ["Docker", "Kubernetes", "AWS", "Google Cloud"],
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="w-full bg-[#0A0A0A] py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-12">
        {/* Section header */}
        <div className="space-y-6 reveal">
          {/* Tag + line */}
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 bg-[#6869E8]" />
              02 / Tech Stack
            </span>
            <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#6869E8]/30 to-transparent" />
          </div>

          {/* Heading + description */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[#1f1f2e]">
            <h2 className="border-l-4 border-[#6869E8] pl-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
              Tech Stack <span className="text-[#6869E8]">&amp; Tools</span>
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-group reveal-stagger">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.name}
              style={{ "--c": cat.color } as CSSProperties}
              className="tech-card group relative overflow-hidden rounded-none bg-[#0F0F13] border border-[#1f1f2e] flex flex-col h-full"
            >
              {/* decorative layers */}
              <span
                aria-hidden="true"
                className="tech-glow pointer-events-none absolute inset-0"
              />
              <span
                aria-hidden="true"
                className="tech-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"
              />
              <span
                aria-hidden="true"
                className="tech-topline absolute left-0 top-0 w-full"
                style={{ backgroundColor: cat.color }}
              />
              <span aria-hidden="true" className="tech-corner tech-corner-tl" />
              <span aria-hidden="true" className="tech-corner tech-corner-br" />

              <div className="relative flex-1 p-6 space-y-6">
                {/* Icon + index */}
                <div className="flex items-start justify-between">
                  <div
                    className="tech-icon w-11 h-11 rounded-none flex items-center justify-center text-xl border"
                    style={{
                      backgroundColor: `${cat.color}15`,
                      color: cat.color,
                      borderColor: `${cat.color}40`,
                    }}
                  >
                    {cat.icon}
                  </div>
                  <span className="font-mono text-[14px] lg:text-[clamp(14px,1.6vh,16px)] tracking-[0.2em] text-[#4a4a5a] group-hover:text-[var(--c)] transition-colors">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <div className="space-y-2">
                  <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#F0F0F0] leading-snug">
                    {cat.name}
                  </h3>
                  <span
                    className="block h-px w-8 group-hover:w-16 transition-all duration-500"
                    style={{ backgroundColor: cat.color }}
                  />
                </div>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.techs.map((t, i) => (
                    <span
                      key={t}
                      style={{ "--i": i } as CSSProperties}
                      className="tech-chip rounded-none px-2.5 py-1 border border-[#242433] bg-[#14141b] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono text-[#9a9aae]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="relative flex items-center justify-between px-6 py-3 border-t border-[#1f1f2e] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-widest"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
