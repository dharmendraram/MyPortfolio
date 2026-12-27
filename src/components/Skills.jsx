import React from "react";
import { skillsData } from "../data/data";
import { LuTerminal, LuDatabase, LuCode, LuWrench, LuLayers } from "react-icons/lu";
import { useScrollReveal } from "../hooks/useScrollReveal";

const categoryIcons = {
  "Backend Development": LuTerminal,
  "Database & Storage": LuDatabase,
  "Frontend Development": LuCode,
  "DevOps & Deployment": LuLayers,
  "Tools & Software": LuWrench,
};

const Skills = () => {
  const [headerRef, headerVisible] = useScrollReveal(0.1);
  const [gridRef, gridVisible] = useScrollReveal(0.05);
  const totalSkills = skillsData.reduce((total, category) => total + category.skills.length, 0);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden border-t border-slate-200/60 py-16 dark:border-white/10 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <div
          ref={headerRef}
          className={`mb-10 flex flex-col gap-5 transition-all duration-700 ease-out sm:mb-12 sm:flex-row sm:items-end sm:justify-between ${
            headerVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
              What I work with
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Technical <span className="text-teal-600 dark:text-teal-400">expertise</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-neutral-400 sm:text-base">
              The technologies and tools I use to build reliable, end-to-end digital products.
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <span className="text-2xl font-bold tracking-tight text-teal-600 dark:text-teal-400">{totalSkills}</span>
            <span className="text-xs leading-4 text-slate-500 dark:text-neutral-400">technologies<br />across {skillsData.length} areas</span>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category, index) => {
            const Icon = categoryIcons[category.title] || LuCode;

            return (
              <article
                key={category.title}
                style={{ transitionDelay: gridVisible ? `${index * 80}ms` : "0ms" }}
                className={`group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-slate-900/[0.04] dark:border-white/10 dark:bg-[#17191b] dark:hover:shadow-black/20 sm:p-6 ${
                  gridVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-neutral-500">
                        {category.skills.length} {category.skills.length === 1 ? "technology" : "technologies"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-teal-500/30 hover:bg-teal-500/5 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:border-teal-500/30 dark:hover:bg-teal-500/[0.06] sm:text-[13px]"
                    >
                      <span className="flex h-4 w-4 items-center justify-center text-base">{item.icon}</span>
                      {item.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
