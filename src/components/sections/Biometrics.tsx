const skills = [
  { category: "Languages", items: "JavaScript · TypeScript · Python · Java · C++ · SQL" },
  { category: "Front-End", items: "React.js · Angular · HTML5 · CSS3 · Angular Material" },
  { category: "Back-End & Cloud", items: "Node.js · Express.js · FastAPI · REST APIs · AWS" },
  { category: "AI & Data", items: "Generative AI · OpenAI APIs · Prompt Engineering · DuckDB · Data Analytics" }
] as const;

const stats = [
  ["2+", "Years SDE Experience"],
  ["50%", "Faster Customer Onboarding"],
  ["2", "Live Production Products"],
  ["3.68", "MBA GPA · Golden Gate Univ."]
] as const;

export const Biometrics = () => {
  return (
    <section
      id="systems"
      className="border-y border-white/10 bg-charcoal px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-16">

        {/* Identity block */}
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widecode text-volt">
              // IDENTITY_BLOCK
            </p>
            <h2 className="mt-5 text-5xl font-black uppercase italic leading-none tracking-normal md:text-8xl">
              Utkarsh<br />Chauhan.
            </h2>
            <p className="mt-4 font-mono text-xs uppercase tracking-wide text-white/45">
              Bengaluru, Karnataka · India
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-base leading-relaxed text-white/70">
              Software Development Engineer with <span className="text-volt font-bold">2+ years</span> building
              scalable web applications, APIs, and enterprise software products at{" "}
              <span className="text-white font-bold">Amadeus IT</span>. Experienced across the full stack —
              React, Angular, TypeScript, Python (FastAPI), Node.js, and AWS.
            </p>
            <p className="text-base leading-relaxed text-white/70">
              Outside of enterprise work, I build AI-powered products and data-driven platforms.
              I apply the same discipline I bring to the gym — precision, consistency, and zero wasted reps.
            </p>
          </div>
        </div>

        {/* Skills grid */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-widecode text-volt">
            // TECH_STACK
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map(({ category, items }) => (
              <div key={category} className="border border-white/10 bg-black/35 p-5">
                <p className="font-mono text-xs uppercase tracking-wide text-white/45">
                  {category}
                </p>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-bone">
                  {items}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([metric, label]) => (
            <div key={label} className="border border-white/10 bg-black/35 p-5">
              <p className="text-4xl font-black text-volt">{metric}</p>
              <p className="mt-2 font-mono text-xs uppercase leading-tight tracking-wide text-white/45">
                {label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
