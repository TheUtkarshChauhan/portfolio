"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const navItems = [
  { label: "About", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#proof" },
  { label: "Connect", href: "#connect" }
];

export const Navbar = () => {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border border-white/10 bg-black/35 px-3 py-3 backdrop-blur-xl">
        <a
          href="#top"
          className="font-mono text-xs font-bold uppercase tracking-widecode text-volt"
        >
          UC
        </a>

        <div className="hidden items-center gap-6 font-mono text-xs uppercase tracking-wide text-white/70 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-volt"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/TheUtkarshChauhan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center border border-white/10 text-white/75 transition-colors hover:border-volt hover:text-volt"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/theutkarshchauhan/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center border border-white/10 text-white/75 transition-colors hover:border-volt hover:text-volt"
          >
            <Linkedin size={16} />
          </a>
          <MagneticButton
            href="mailto:theutkarshch@gmail.com"
            ariaLabel="Email"
            className="hidden min-h-9 px-3 py-2 text-xs md:inline-flex"
          >
            <Mail size={15} />
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
};
