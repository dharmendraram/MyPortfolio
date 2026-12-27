import React, { useEffect, useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { LuArrowUpRight, LuX, LuExternalLink, LuGithub } from "react-icons/lu";
import { useTheme } from "../context/ThemeContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Portfolio = () => {
  const { projects } = usePortfolio();
  const [selectedItem, setSelectedItem] = useState(null);
  const { isDark } = useTheme();
  const [headerRef, headerVisible] = useScrollReveal(0.1);
  const [gridRef, gridVisible] = useScrollReveal(0.05);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setSelectedItem(null);
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  const cardSurface = isDark
    ? "border-white/10 bg-[#17191b] text-white"
    : "border-slate-200 bg-white text-slate-900";

  return (
    <section id="portfolio" className="relative scroll-mt-20 overflow-hidden border-t border-slate-200/60 py-16 dark:border-white/10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <div
          ref={headerRef}
          className={`mb-10 max-w-3xl transition-all duration-700 sm:mb-12 ${headerVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Selected projects
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-neutral-400 sm:text-base">
            A few products and platforms I have helped build across public services, healthcare, and business.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((item, index) => (
            <button
              type="button"
              key={item.title}
              onClick={() => setSelectedItem(item)}
              style={{ transitionDelay: gridVisible ? `${Math.min(index, 5) * 70}ms` : "0ms" }}
              className={`group overflow-hidden rounded-xl border text-left transition-colors duration-300 hover:border-teal-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111315] ${cardSurface} ${gridVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              aria-label={`View ${item.title} project details`}
            >
              <div className="flex aspect-[16/9] items-center justify-center overflow-hidden bg-slate-100 p-2 dark:bg-[#202326] sm:p-3">
                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-neutral-500">{item.company} · {item.category}</p>
                    <h3 className="mt-1.5 text-base font-semibold tracking-tight">{item.title}</h3>
                  </div>
                  <LuArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-teal-500" />
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-neutral-400">
                  {item.description || "Explore the project details and technologies used."}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedItem(null)}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className={`relative my-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border shadow-2xl md:grid-cols-[1.05fr_0.95fr] ${cardSurface}`}>
            <button type="button" onClick={() => setSelectedItem(null)} aria-label="Close project details" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition hover:bg-black/75">
              <LuX className="h-5 w-5" />
            </button>
            <div className="flex min-h-64 items-center justify-center bg-slate-100 p-3 dark:bg-[#202326] md:min-h-full">
              <img src={selectedItem.image} alt={selectedItem.title} className="max-h-[75vh] w-full object-contain" />
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 dark:text-teal-400">{selectedItem.company} · {selectedItem.category}</p>
              <h3 id="project-modal-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{selectedItem.title}</h3>
              <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-neutral-300">
                {selectedItem.description || "Project details will be added soon."}
              </p>
              {(selectedItem.username || selectedItem.password) && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">Demo access</h4>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    {selectedItem.username && <p><span className="text-slate-500 dark:text-neutral-500">Username </span><span className="font-medium">{selectedItem.username}</span></p>}
                    {selectedItem.password && <p><span className="text-slate-500 dark:text-neutral-500">Password </span><span className="font-medium">{selectedItem.password}</span></p>}
                  </div>
                </div>
              )}
              {selectedItem.technology?.length > 0 && (
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">Technologies</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedItem.technology.map((tech) => <span key={tech} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">{tech}</span>)}
                  </div>
                </div>
              )}
              {(selectedItem.link || selectedItem.github) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {selectedItem.link && <a href={selectedItem.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"><LuExternalLink /> Visit project</a>}
                  {selectedItem.github && <a href={selectedItem.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:border-teal-500/40 dark:border-white/10"><LuGithub /> Source code</a>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
