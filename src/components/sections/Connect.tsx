"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";

const links = [
  {
    label: "LinkedIn",
    handle: "theutkarshchauhan",
    href: "https://www.linkedin.com/in/theutkarshchauhan/",
    icon: Linkedin,
    external: true
  },
  {
    label: "GitHub",
    handle: "TheUtkarshChauhan",
    href: "https://github.com/TheUtkarshChauhan",
    icon: Github,
    external: true
  },
  {
    label: "Instagram",
    handle: "@oatsvscornflakes",
    href: "https://instagram.com/oatsvscornflakes",
    icon: Instagram,
    external: true
  },
  {
    label: "Email",
    handle: "theutkarshch@gmail.com",
    href: "mailto:theutkarshch@gmail.com",
    icon: Mail,
    external: false
  }
] as const;

export const Connect = () => {
  return (
    <footer
      id="connect"
      className="border-t border-white/10 bg-obsidian px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widecode text-volt">
            {"// CONTACT_TERMINAL"}
          </p>
          <h3 className="mt-5 text-6xl font-black uppercase italic leading-none tracking-normal md:text-9xl">
            Let&apos;s work.
          </h3>
        </div>

        <div className="grid content-end gap-3">
          {links.map(({ label, handle, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group relative flex min-h-16 items-center justify-between overflow-hidden border border-white/10 px-5 text-xl font-black uppercase transition-colors duration-300 hover:border-volt"
            >
              {/* Label + handle stacked — label slides up & out, handle slides up & in.
                  flex-1 ensures the span fills available width so longer handles aren't clipped. */}
              <span className="relative flex h-6 flex-1 flex-col overflow-hidden">
                <span className="translate-y-0 transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                  {label}
                </span>
                <span className="absolute top-full whitespace-nowrap text-volt transition-transform duration-300 ease-in-out group-hover:-translate-y-full font-mono text-sm tracking-wide normal-case">
                  {handle}
                </span>
              </span>

              <Icon
                size={22}
                className="shrink-0 text-white/45 transition-colors duration-300 group-hover:text-volt"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

