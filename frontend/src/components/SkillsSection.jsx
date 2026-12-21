import { useMemo, useState } from "react";
import { Layers, Sparkles } from "lucide-react";

const LEVEL_META = [
  { min: 85, label: "Expert", color: "bg-emerald-500 dark:bg-emerald-400" },
  { min: 65, label: "Advanced", color: "bg-indigo-600 dark:bg-indigo-500" },
  { min: 40, label: "Intermediate", color: "bg-sky-600 dark:bg-sky-400" },
  { min: 0, label: "Beginner", color: "bg-amber-500 dark:bg-amber-400" },
];

function getLevelMeta(rawLevel) {
  const level = Math.min(100, Math.max(0, Number(rawLevel) || 0));
  const matched = LEVEL_META.find((item) => level >= item.min) || LEVEL_META[3];
  return { level, ...matched };
}

export default function SkillsSection({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = new Set(
      skills.map((s) => (s.category || "General").trim() || "General"),
    );
    return ["All", ...Array.from(unique)];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return skills;
    return skills.filter(
      (s) => ((s.category || "General").trim() || "General") === activeCategory,
    );
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" />
            Core Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            Skills
          </h2>
        </div>

        {skills.length > 0 && categories.length > 2 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {skills.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center dark:border-slate-800 dark:bg-slate-900/50">
          <Layers className="mx-auto h-8 w-8 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            No skills added yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const { level, label, color } = getLevelMeta(skill.level);
            const category = (skill.category || "General").trim() || "General";

            return (
              <article
                key={skill._id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/80 dark:shadow-none dark:hover:border-indigo-500/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                      {skill.name}
                    </h3>
                    <span className="mt-1 inline-block rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                      {category}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {level}%
                    </span>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${color}`}
                    style={{ width: `${level}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}