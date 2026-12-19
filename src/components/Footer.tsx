import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const EMAIL = "student0cse11@gmail.com";
const PHONE_RAW = "+8801581948785";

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

export default function Footer() {
  return (
    <footer
      id="contact-info"
      className="relative w-full bg-[#080808] overflow-hidden"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6869E8] to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-[#6869E8]/10 blur-[100px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              aria-label="Go to home page"
              className="inline-flex items-center gap-2.5"
            >
              <img
                src="/logo.svg"
                alt="SR Logo"
                className="h-10 w-10 rounded-none bg-black"
              />
              <span className="text-white font-semibold text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)]">
                Subroto Roy
              </span>
            </Link>

            <p className="text-base text-[#8A8A9A] leading-relaxed max-w-sm">
              Subroto Roy (TPI Subroto) — AI-Powered Forward Deployed Engineer from
              Thakurgaon Polytechnic Institute (TPI), building modern web
              applications and scalable systems that turn ideas into real-world
              impact.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-12 h-12 border border-white/10 bg-white/[0.03] flex items-center justify-center text-[#8A8A9A] hover:text-white hover:border-[#6869E8] hover:bg-[#6869E8]/15 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 fill-current"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-5">
            <h3 className="text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em] text-[#8B8CF0]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#8A8A9A] hover:text-white transition-colors"
                  >
                    <span className="w-0 h-px bg-[#6869E8] transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <h3 className="text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em] text-[#8B8CF0]">
              Get in Touch
            </h3>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE_RAW}`}
                className="group flex items-center gap-4 p-4 border border-white/[0.07] bg-white/[0.02] hover:border-[#6869E8]/50 hover:bg-[#6869E8]/[0.06] transition-all duration-300"
              >
                <span className="w-10 h-10 shrink-0 flex items-center justify-center border border-[#6869E8]/30 bg-[#6869E8]/10 text-[#8B8CF0] text-[16px]">
                  ☎
                </span>
                <span>
                  <span className="block text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-wider text-[#6b6b7b]">
                    Phone
                  </span>
                  <span className="block text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#F0F0F0] group-hover:text-white">
                    +880 1581 948785
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-4 p-4 border border-white/[0.07] bg-white/[0.02] hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/[0.05] transition-all duration-300"
              >
                <span className="w-10 h-10 shrink-0 flex items-center justify-center border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] text-[16px]">
                  ✉
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-wider text-[#6b6b7b]">
                    Email
                  </span>
                  <span className="block text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#F0F0F0] group-hover:text-white truncate">
                    {EMAIL}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#6b6b7b]">
            © 2026 Subroto Roy. All rights reserved.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-wider text-[#8A8A9A] hover:text-white transition-colors"
          >
            Back to top
            <span className="w-7 h-7 border border-white/10 flex items-center justify-center group-hover:border-[#6869E8] group-hover:bg-[#6869E8]/15 group-hover:-translate-y-0.5 transition-all duration-300">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
