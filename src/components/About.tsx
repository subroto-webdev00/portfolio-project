const FEATURES = [
  {
    icon: "⚙",
    color: "#6869E8",
    title: "DevOps & CI/CD",
    desc: "Containerization, Automated Deployments, Cloud Hosting",
  },
  {
    icon: "🗄",
    color: "#38BDF8",
    title: "Database Management",
    desc: "Query Optimization, Schema Design, Caching Strategies",
    link: true,
  },
  {
    icon: "🛡",
    color: "#8B5CF6",
    title: "Security & Auth",
    desc: "OAuth2/JWT, Rate Limiting, Data Encryption",
  },
];

export default function About() {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-5 md:px-8 py-12">
      {/* Section header */}
      <div className="mb-8 reveal-load">
        {/* Top label row */}
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#6869E8] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em]">
            <span className="h-1.5 w-1.5 bg-[#6869E8]" />
            01 / About
          </span>
          <span className="flex-1 h-px bg-gradient-to-r from-[#2A2A2A] to-transparent" />
        </div>

        {/* Title row */}
        <div className="mt-6 flex flex-col md:flex-row md:items-start md:justify-between gap-5 border-b border-[#2A2A2A] pb-6">
          <h2 className="pl-5 border-l-4 border-[#6869E8] text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F0F0F0] leading-none">
            About <span className="text-[#6869E8]">Us</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: About Us bio card */}
        <div className="lg:col-span-7 reveal-left">
          <div className="p-6 sm:p-8 rounded-none bg-[#111111] border border-[#2A2A2A] shadow-xl space-y-5">
            <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-bold text-[#F0F0F0]">
              Who Am I?
            </h3>
            <p className="text-base text-[#8A8A9A] leading-relaxed">
              I am Subroto Roy, also known as TPI Subroto, a Forward Deployed
              Engineer passionate about solving complex real-world problems
              through scalable software and AI-powered solutions. I specialize in backend engineering, API development,
              database architecture, and cloud infrastructure.
            </p>
            <p className="text-base text-[#8A8A9A] leading-relaxed">
              I focus on building intelligent systems, integrating AI
              capabilities, optimizing performance, and deploying
              production-ready applications. My goal is to turn complex
              requirements into reliable technology solutions that deliver
              real-world impact.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[#6869E8] text-lg">🎓</span>
              <span className="text-[14px] text-[#8A8A9A]">
                Diploma in Mechatronics Technology — Thakurgaon Polytechnic Institute (TPI), Bangladesh
              </span>
            </div>
            <a
              href="#resume"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-gradient-to-r from-[#6869E8] to-[#6B6BF1] text-white font-semibold text-[15px] shadow hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              See Resume <span className="text-[16px]">→</span>
            </a>
          </div>
        </div>

        {/* Right: feature cards */}
        <div className="lg:col-span-5 space-y-4 reveal-group">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-none bg-[#111111] border border-[#2A2A2A] shadow-sm flex items-start gap-4 hover:border-[#6869E8]/60 transition-all"
            >
              <div className="flex items-center gap-3 shrink-0">
                <div
                  className="w-10 h-10 rounded-none flex items-center justify-center text-lg border"
                  style={{
                    backgroundColor: `${f.color}15`,
                    color: f.color,
                    borderColor: `${f.color}40`,
                  }}
                >
                  {f.icon}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#F0F0F0]">
                  {f.title}
                </h3>
                <p className="text-base text-[#8A8A9A]">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
