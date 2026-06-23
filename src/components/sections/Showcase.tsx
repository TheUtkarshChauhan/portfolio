import { PROJECTS } from "@/lib/constants";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const Showcase = () => {
  return (
    <section id="proof" className="relative overflow-hidden bg-black px-4 py-24 md:px-8">
      <Image
        src="/Sequence3/ezgif-frame-060.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widecode text-volt">
              // PROJECT_LOG
            </p>
            <h2 className="mt-4 text-5xl font-black uppercase italic leading-none tracking-normal md:text-8xl">
              Built &amp; Shipped
            </h2>
          </div>
          <p className="max-w-sm text-sm uppercase leading-relaxed tracking-wide text-white/55">
            Systems built with the same bias as training: clean execution,
            controlled intensity, measurable output.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => {
            const Wrapper = project.href ? "a" : "article";
            const wrapperProps = project.href
              ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Wrapper
                key={project.title}
                {...(wrapperProps as Record<string, string>)}
                className="group min-h-[20rem] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-volt"
              >
                <div className="flex h-full flex-col justify-between gap-10">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-mono text-xs uppercase tracking-wide text-white/45">
                        {project.stack}
                      </p>
                      {project.href && (
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-white/30 transition-colors group-hover:text-volt"
                        />
                      )}
                    </div>
                    <h3 className="mt-5 text-3xl font-black uppercase italic leading-none">
                      {project.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-6xl font-black text-volt">{project.metric}</p>
                    <p className="mt-4 text-sm uppercase leading-relaxed tracking-wide text-white/55">
                      {project.detail}
                    </p>
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};
