import type { CSSProperties } from "react";

const EDUCATION = [
  {
    degree: "SSC Examination",
    inst: "Alock chad school",
    years: "2021 — 2023",
    desc: "Duhuli, kaligong, lalmonirhat",
  },
  {
    degree: "Diploma in Engineering",
    inst: "Thakurgaon polytechnic institute",
    years: "2023 — 2027",
    desc: "",
  },
];

const WORK = [
  {
    title: "AI Powered FDE",
    place: "Expertise",
    years: "2024 — Present",
    desc: "Developing AI-powered forward-deployed solutions with clean architecture and scalable performance.",
  },
];

function ResumeCard({
  color,
  years,
  title,
  place,
  desc,
  flex: isFlex = false,
}: {
  color: string;
  years: string;
  title: string;
  place: string;
  desc: string;
  flex?: boolean;
}) {
  return (
    <div
      className={`relative ml-6 ${isFlex ? "flex-1" : ""}`}
      style={{ "--c": color } as CSSProperties}>
      <span
        aria-hidden="true"
        className="res-node absolute top-7 -left-[28.5px] w-2 h-2 rounded-none bg-[#0A0A0A] border"
        style={{ borderColor: color }}
      />
      <div className={`res-card group relative overflow-hidden rounded-none bg-[#0F0F13] border border-[#1f1f2e] p-5 space-y-3 ${isFlex ? "flex-1 flex flex-col" : ""}`}>
        <span
          aria-hidden="true"
          className="res-glow pointer-events-none absolute inset-0"
        />
        <span
          aria-hidden="true"
          className="res-bar absolute left-0 top-0 h-full w-[3px]"
          style={{ backgroundColor: color }}
        />

        <div className="relative flex items-center justify-between gap-2">
          <span
            className="inline-block px-2.5 py-1 rounded-none border text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono font-bold tracking-wider"
            style={{
              color,
              borderColor: `${color}55`,
              backgroundColor: `${color}12`,
            }}
          >
            {years}
          </span>
          <span className="res-arrow text-[16px]" style={{ color }}>
            →
          </span>
        </div>

        <div className="relative space-y-1">
          <h4 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#F0F0F0] group-hover:text-white transition-colors">
            {title}
          </h4>
          <p
            className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] text-[#8A8A9A]"
            style={{ color }}
          >
            {place}
          </p>
        </div>

        {desc && (
          <p className="relative text-base text-[#8A8A9A] leading-relaxed pt-3 border-t border-[#1f1f2e]">
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ExperienceEducation() {
  return (
    <section id="resume" className="w-full bg-[#0A0A0A] py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-12">
        <div className="space-y-6 reveal">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 bg-[#6869E8]" />
              04 / Resume
            </span>
            <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#6869E8]/30 to-transparent" />
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[#1f1f2e]">
            <h2 className="border-l-4 border-[#6869E8] pl-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
              Experience <span className="text-[#6869E8]">&amp; Education</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="flex flex-col h-full reveal-left">
            <div className="flex items-center gap-3 shrink-0">
              <span className="w-2.5 h-2.5 rounded-none bg-[#38BDF8]" />
              <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#38BDF8]">
                Educational Experience
              </h3>
              <span className="flex-1 h-px bg-gradient-to-r from-[#38BDF8]/30 to-transparent" />
            </div>
            <div className="relative border-l border-[#1f1f2e] flex-1 flex flex-col space-y-4">
              {EDUCATION.map((e) => (
                <ResumeCard
                  key={e.degree + e.years}
                  color="#38BDF8"
                  years={e.years}
                  title={e.degree}
                  place={e.inst}
                  desc={e.desc}
                  flex={true}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col h-full reveal-right">
            <div className="flex items-center gap-3 shrink-0">
              <span className="w-2.5 h-2.5 rounded-none bg-[#6869E8]" />
              <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#6869E8]">
                Work Experience
              </h3>
              <span className="flex-1 h-px bg-gradient-to-r from-[#6869E8]/30 to-transparent" />
            </div>
            <div className="relative border-l border-[#1f1f2e] flex-1 flex flex-col space-y-4">
              {WORK.map((w) => (
                <ResumeCard
                  key={w.title + w.years}
                  color="#6869E8"
                  years={w.years}
                  title={w.title}
                  place={w.place}
                  desc={w.desc}
                  flex={true}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
