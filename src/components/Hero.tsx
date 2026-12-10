export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full max-w-7xl mx-auto px-5 md:px-8 py-16 overflow-hidden lg:min-h-[70vh] lg:flex lg:items-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[clamp(3rem,6vw,5rem)] items-center relative w-full">
        {/* Left: Text */}
        <div className="lg:col-span-7 flex flex-col space-y-8 lg:space-y-[clamp(2rem,6vh,3.5rem)] min-w-0">
          <p className="text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#8A8A9A] italic reveal-load">
            Complex logic turned into clean code.
          </p>

          {/* Heading */}
          <div className="space-y-3 reveal-load reveal-d1">
            <h1 className="text-4xl sm:text-5xl lg:text-[clamp(2.25rem,6vh,3.5rem)] font-extrabold tracking-tight text-[#6869E8] leading-[1.1]">
              <span className="whitespace-nowrap">Building Solutions</span>
              <span className="block text-white">for Real-World Problems</span>
            </h1>

            <p className="text-base text-[#A0A0B0] max-w-2xl pt-3 leading-relaxed">
              This is Subroto Roy. An AI-Powered Forward Deployed Engineer
              passionate about building modern web applications, intelligent
              digital solutions, and scalable systems that turn ideas into
              real-world impact.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-5 pt-1 reveal-load reveal-d2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-7 lg:px-8 py-3.5 lg:py-[clamp(0.8rem,1.8vh,1rem)] bg-[#6869E8] text-white font-semibold text-[15px] shadow-lg hover:shadow-[#6869E8]/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>View Projects</span>
              <span className="text-[16px]">↗</span>
            </a>

            <a
              href="/subroto-cv.pdf"
              download="subroto-cv.pdf"
              className="inline-flex items-center gap-2.5 px-7 lg:px-8 py-3.5 lg:py-[clamp(0.8rem,1.8vh,1rem)] bg-transparent border border-[#2A2A2A] text-white hover:border-[#6869E8] hover:text-[#6869E8] transition-all"
            >
              <span className="text-[16px]">↓</span>
              <span className="font-semibold text-[15px]">Download Resume</span>
            </a>
          </div>

          {/* Technology Stack */}
          <div className="pt-0 reveal-load reveal-d3">
            <div className="flex flex-nowrap items-center gap-2 overflow-hidden">
              {[
                "Python",
                "TypeScript",
                "FastAPI",
                "PostgreSQL",
                "LLM / AI Engineering",
                "Docker & AWS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5
                  px-2 py-1
                  bg-[#6869E8]/[0.07]
                  border border-[#6869E8]/25
                  rounded-none
                  font-mono text-[10px] sm:text-[11px]
                  tracking-wide text-[#A0A0B0]
                  transition-all duration-300
                  hover:text-white
                  hover:border-[#60A5FA]/70
                  hover:bg-[#6869E8]/[0.14]
                  hover:shadow-[0_0_14px_rgba(104,105,232,0.2)]"
                >
                  <span className="text-[#6869E8] group-hover:text-[#60A5FA]">
                    &gt;
                  </span>

                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center reveal-load reveal-pop reveal-d2 lg:pl-4">
          <img
            src="/hero.png"
            alt="Hero portrait"
            className="w-72 h-72 sm:w-[24rem] sm:h-[24rem] lg:w-[clamp(20rem,52vh,28rem)] lg:h-[clamp(20rem,52vh,28rem)] max-w-full object-cover shadow-[0_0_40px_rgba(104,105,232,0.25)]"
          />
        </div>
      </div>
    </section>
  );
}
