"use client";

import type { MouseEvent } from "react";
import { useState } from "react";

const PROJECTS = [
  {
    num: "1",
    title: "Polytechinc attendance system",
    active: true,
    url: "https://polyattend-system2026.vercel.app/",
  },
];

export default function FeaturedProjects() {
  const [clickedProject, setClickedProject] = useState<string | null>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleClick = (num: string) => {
    setClickedProject(num);
  };

  return (
    <section id="projects" className="w-full bg-[#0A0A0A] py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-12">
        {/* Section header */}
        <div className="space-y-6 reveal">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 bg-[#6869E8]" />
              03 / Projects
            </span>
            <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#6869E8]/30 to-transparent" />
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[#1f1f2e]">
            <h2 className="border-l-4 border-[#6869E8] pl-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
              Featured <span className="text-[#6869E8]">Projects</span>
            </h2>
          </div>
        </div>

        {/* Project list */}
        <div className="space-y-3 w-full reveal-group">
          {PROJECTS.map((p) => (
            <a
              key={p.num}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleMove}
              onClick={() => handleClick(p.num)}
              className={`project-row group relative flex items-center justify-between gap-4 px-5 py-6 rounded-lg overflow-hidden ${p.active ? "bg-[#111111] border border-[#6869E8]/40" : "border border-[#1A1A1A]"}`}
            >
              <span
                aria-hidden="true"
                className="project-spotlight pointer-events-none absolute inset-0"
              />
              <span
                aria-hidden="true"
                className="project-bar absolute left-0 top-0 h-full w-[3px] bg-[#6869E8]"
              />

              <div className="relative flex items-center gap-4">
                <span className="project-num text-[14px] font-mono text-[#8A8A9A] w-6">
                  {p.num}:
                </span>
                <span
                  className={`project-title text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold tracking-wide ${p.active ? "text-[#6869E8]" : "text-[#F0F0F0]"}`}
                >
                  {p.title}
                </span>
              </div>

              <span className="project-arrow-box relative w-10 h-10 shrink-0 flex items-center justify-center rounded-full border border-[#6869E8]/30 text-[#8B8CF0]">
                <span className="project-arrow text-[16px] leading-none">
                  {clickedProject === p.num ? "↑" : "→"}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
