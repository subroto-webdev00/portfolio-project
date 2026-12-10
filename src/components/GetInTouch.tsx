"use client";

const HIGHLIGHTS = [
  {
    label: "Location",
    value: "Bangladesh",
    icon: "map-pin",
  },
  {
    label: "Focus",
    value: "Full-Stack & AI",
    icon: "layers",
  },
  {
    label: "Response",
    value: "Within 24 Hours",
    icon: "clock",
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/subroto-webdev00",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/subroto-kumar-a8603a3a7/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584801622304",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
];

function HighlightIcon({ icon }: { icon: string }) {
  const commonProps = {
    className: "h-5 w-5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  return (
    <svg {...commonProps}>
      {icon === "map-pin" && (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}

      {icon === "layers" && (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </>
      )}

      {icon === "clock" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
    </svg>
  );
}

export default function GetInTouch() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#0A0A0A] py-20 sm:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#6869E8]/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#38BDF8]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl space-y-10 px-5 md:px-8">
        {/* Section Header */}
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap border border-[#6869E8]/50 bg-[#6869E8]/10 px-3 py-1.5 font-mono text-[14px] uppercase tracking-[0.2em] text-[#8B8CF0] lg:text-[clamp(14px,1.6vh,16px)]">
              <span className="h-1.5 w-1.5 bg-[#6869E8]" />
              06 / Contact
            </span>

            <span className="hidden h-px flex-1 bg-gradient-to-r from-[#6869E8]/30 to-transparent sm:block" />
          </div>

          <div className="relative z-10 flex flex-col gap-4 border-b border-[#1f1f2e] pb-6 md:flex-row md:items-start md:justify-between">
            <h2 className="border-l-4 border-[#6869E8] pl-4 text-3xl font-extrabold leading-none tracking-tight text-white sm:text-4xl">
              Get in<span className="text-[#6869E8]"> Touch</span>
            </h2>
          </div>
        </div>

        {/* Main Contact Panel */}
        <div className="reveal relative overflow-hidden border border-[#6869E8]/20 bg-[#0C0C12] shadow-2xl shadow-black/30">
          {/* Grid Background */}
          <div
            aria-hidden="true"
            className="cta-grid absolute inset-0 opacity-40"
          />

          {/* Decorative Glow */}
          <div
            aria-hidden="true"
            className="absolute -left-32 -top-32 h-[350px] w-[350px] rounded-full bg-[#6869E8]/10 blur-[120px]"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Developer Info */}
            <div className="flex flex-col justify-between gap-10 border-b border-[#1f1f2e] p-6 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-12">
              <div className="space-y-7">
                {/* Availability Badge */}
                <span className="inline-flex items-center gap-2.5 border border-[#6869E8]/40 bg-[#6869E8]/10 px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-[#A9AAF5] sm:text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 bg-emerald-400" />
                  </span>
                  Available for work
                </span>

                {/* CTA Heading */}
                <h3 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-4xl">
                  Do You Need a{" "}
                  <span className="text-[#6869E8]">Solution</span>?
                </h3>

                <p className="text-base leading-relaxed text-[#8A8A9A]">
                  If you need to solve any problem, hire me. I am also open to
                  freelance work, internships, junior developer roles, and
                  collaborative open-source projects.
                </p>
              </div>

              {/* Professional Highlights */}
              <div className="grid grid-cols-1 divide-y divide-[#252536] border border-[#252536] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="group relative flex flex-col gap-3 bg-[#0F0F13]/70 px-4 py-5 transition-all duration-300 hover:bg-[#6869E8]/[0.07]"
                  >
                    {/* Icon */}
                    <div className="flex h-10 w-10 items-center justify-center border border-[#6869E8]/20 bg-[#6869E8]/10 text-[#999AFF] transition-all duration-300 group-hover:border-[#6869E8]/60 group-hover:bg-[#6869E8]/20 group-hover:text-white">
                      <HighlightIcon icon={item.icon} />
                    </div>

                    {/* Label */}
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#77778B]">
                      {item.label}
                    </span>

                    {/* Value */}
                    <span className="text-sm font-semibold leading-snug text-[#E0E0EA]">
                      {item.value}
                    </span>

                    {/* Bottom Accent */}
                    <span className="absolute bottom-0 left-4 h-[2px] w-0 bg-[#6869E8] transition-all duration-300 group-hover:w-8" />
                  </div>
                ))}
              </div>

            </div>

            {/* Right Side: Contact Form */}
            <div
              id="contact-form"
              className="space-y-8 p-6 sm:p-10 lg:col-span-6 lg:px-12 lg:py-12"
            >
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  // Connect your API or email service here.
                }}
              >
                <div className="flex items-center gap-4">
                  <h4 className="inline-flex items-center gap-2.5 whitespace-nowrap border border-[#6869E8]/40 bg-[#6869E8]/10 px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-[#A9AAF5] sm:text-sm">
                    <span className="h-1.5 w-1.5 bg-[#6869E8]" />
                    Send a Message
                  </h4>

                  <span className="ml-6 h-px flex-1 bg-gradient-to-r from-[#6869E8]/40 to-[#1f1f2e] sm:ml-16 lg:-mr-12" />
                </div>

                {/* Name + Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#8A8A9A]"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-[#4a4a5a] focus:border-[#6869E8] focus:ring-1 focus:ring-[#6869E8]/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#8A8A9A]"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-[#4a4a5a] focus:border-[#6869E8] focus:ring-1 focus:ring-[#6869E8]/20"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#8A8A9A]"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full resize-y border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all placeholder:text-[#4a4a5a] focus:border-[#6869E8] focus:ring-1 focus:ring-[#6869E8]/20"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 border border-[#6869E8] bg-[#6869E8] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7C7DF5] hover:shadow-[0_0_28px_rgba(104,105,232,0.4)] active:translate-y-0"
                >
                  Send Message
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
