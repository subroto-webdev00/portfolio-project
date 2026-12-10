"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// Icons as inline text (lucide-react not installed)
const ArrowIcon = "↗";
const MenuIcon = "☰";
const CloseIcon = "✕";

const NAV_LINKS = ["Home", "About Us", "Project", "Resume", "Blog", "Contact"];

const NAV_HREFS: Record<string, string> = {
  Home: "#",
  "About Us": "#about",
  Project: "#projects",
  Resume: "#resume",
  Blog: "#blog",
  Contact: "#contact",
};

const SECTION_MAP: Record<string, string> = {
  about: "About Us",
  "tech-stack": "About Us",
  projects: "Project",
  resume: "Resume",
  blog: "Blog",
  contact: "Contact",
};

const SECTION_ORDER = Object.keys(SECTION_MAP);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const [active, setActive] = useState("Home");

  const lockUntil = useRef(0);

  const go = (link: string) => {
    lockUntil.current = Date.now() + 1400;
    setActive(link);
  };

  // Scroll Spy
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;

      if (Date.now() < lockUntil.current) return;

      const line = window.innerHeight * 0.4;
      let current = "Home";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);

        if (el && el.getBoundingClientRect().top <= line) {
          current = SECTION_MAP[id];
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) current = "Contact";

      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (t: number, o?: object) => void;
        };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(0, { duration: 0.7 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Nav item styling
  const itemClass = (link: string) => {
    const base =
      "px-3 lg:px-4 py-2 rounded-none text-[12.5px] lg:text-[14px] font-medium border transition-all duration-300";

    if (active === link) {
      return `${base} text-white bg-transparent border-[#60a5fa] shadow-[0_0_14px_rgba(96,165,250,0.28)]`;
    }

    return `${base} border-transparent text-[#a9a3c9] hover:text-white hover:bg-white/[0.05]`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent px-3 sm:px-5 pt-8 reveal-load reveal-down">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Navbar body */}
          <div
            className="overflow-hidden rounded-none border border-[#8b7cf0]/30
            bg-gradient-to-br from-[#a78bfa]/[0.16] via-[#8b7cf0]/[0.10] to-[#60a5fa]/[0.08]
            bg-[#1a1530]/70 backdrop-blur-xl
            shadow-[0_0_24px_rgba(139,124,240,0.14),0_8px_24px_rgba(0,0,0,0.25)]"
          >
            <div className="h-[61px] px-2.5 md:px-3 flex items-center justify-between gap-6">
              {/* Logo */}
              <Link
                href="/"
                aria-label="Go to home page"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    go("Home");
                    scrollToTop();
                  }
                }}
                className="logo-link group flex items-center gap-2.5 shrink-0 pl-1 outline-none active:scale-[0.96] transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-[#6869E8]/70"
              >
                <span className="logo-mark relative flex h-10 w-10 items-center justify-center border border-transparent transition-all duration-300 group-hover:border-[#6869E8] group-hover:bg-[#6869E8]/10 group-hover:shadow-[0_0_22px_rgba(104,105,232,0.55)] group-hover:-translate-y-0.5 group-active:shadow-[0_0_30px_rgba(104,105,232,0.8)]">
                  <img
                    src="/logo.svg"
                    alt="SR Logo"
                    className="h-10 w-10 rounded-none transition-transform duration-300 group-hover:scale-110"
                  />
                </span>

                <span className="text-[#F0F0F0] font-semibold text-[15px] hidden sm:inline-block transition-colors duration-300 group-hover:text-[#A9AAF5]">
                  Subroto
                </span>
              </Link>

              {/* Desktop Nav links */}
              <nav className="hidden md:flex items-center gap-1 lg:gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link}
                    href={NAV_HREFS[link]}
                    onClick={(e) => {
                      go(link);

                      if (link === "Home") {
                        e.preventDefault();
                        scrollToTop();
                      }
                    }}
                    className={itemClass(link)}
                  >
                    {link}
                  </a>
                ))}
              </nav>

              {/* Hire me + Mobile button */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#contact"
                  onClick={() => go("Contact")}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-none bg-gradient-to-r from-[#5D66D5] to-[#6973DA] text-white text-[13px] font-medium shadow-[0_4px_16px_rgba(93,102,213,0.3)] hover:from-black hover:to-black hover:shadow-none transition-all"
                >
                  Hire me
                  <span className="text-[12px]">{ArrowIcon}</span>
                </a>

                <button
                  onClick={() => setMobileOpen((p) => !p)}
                  aria-label="Toggle menu"
                  className="md:hidden h-10 w-10 rounded-none border border-[#8b7cf0]/30 text-[#c4bff0] flex items-center justify-center"
                >
                  {mobileOpen ? <span className="text-[18px]">{CloseIcon}</span> : <span className="text-[18px]">{MenuIcon}</span>}
                </button>
              </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
              <div className="md:hidden border-t border-[#8b7cf0]/20 px-5 py-4">
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link}>
                      <a
                        href={NAV_HREFS[link]}
                        onClick={(e) => {
                          go(link);
                          setMobileOpen(false);

                          if (link === "Home") {
                            e.preventDefault();
                            scrollToTop();
                          }
                        }}
                        className={`block py-2 pl-3 text-[14px] border-l-2 transition-all duration-300 ${
                          active === link
                            ? "text-white border-[#60a5fa] shadow-[-3px_0_10px_rgba(96,165,250,0.25)]"
                            : "text-[#a9a3c9] border-transparent hover:text-white"
                        }`}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
