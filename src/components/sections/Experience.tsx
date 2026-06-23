import { EDUCATION, EXPERIENCE } from "@/lib/constants";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="border-y border-white/10 bg-obsidian px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">

        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widecode text-volt">
              // WORK_LOG
            </p>
            <h2 className="mt-4 text-5xl font-black uppercase italic leading-none tracking-normal md:text-8xl">
              Experience
            </h2>
          </div>
          <p className="max-w-sm text-sm uppercase leading-relaxed tracking-wide text-white/55">
            Two years of building at enterprise scale. Side projects in production.
            Every sprint treated like a training block.
          </p>
        </div>

        {/* Experience entries */}
        <div className="space-y-4">
          {EXPERIENCE.map((job) => (
            <div
              key={job.company}
              className="group border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-volt md:p-8"
            >
              {/* Header row */}
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wide text-volt">
                    {job.company}
                  </p>
                  <h3 className="mt-2 text-2xl font-black uppercase italic leading-none md:text-3xl">
                    {job.role}
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-xs uppercase tracking-wide text-white/45">
                    {job.period}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wide text-white/30">
                    {job.location}
                  </p>
                </div>
              </div>

              {/* Bullets */}
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                {job.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/65">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education block */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-widecode text-volt">
            // EDUCATION
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="border border-white/10 bg-white/[0.02] p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wide text-white/45">
                  {edu.location} · {edu.period}
                </p>
                <h4 className="mt-3 text-xl font-black uppercase italic leading-none">
                  {edu.institution}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {edu.degree}
                </p>
                <p className="mt-3 font-mono text-xs text-volt">{edu.gpa}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
