import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useTheme } from "../context/ThemeContext";
import user from "../assets/hero/pic3.png";
import { downloadCV } from "../utils/generateCV";
import {
  LuDownload,
  LuArrowRight,
  LuMail,
  LuBriefcase,
  LuGraduationCap,
  LuFolderGit2,
  LuCircleCheck,
} from "react-icons/lu";

const Home = () => {
  const { isDark } = useTheme();
  const [heroRef, heroVisible] = useScrollReveal(0.15);
  const [statsRef, statsVisible] = useScrollReveal(0.15);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const stats = [
    { icon: LuFolderGit2, value: "11+", label: "Live platforms", note: "Government, health & web" },
    { icon: LuBriefcase, value: "2+ yrs", label: "Industry experience", note: "Full-stack engineering" },
    { icon: LuGraduationCap, value: "BCA", label: "Tribhuvan University", note: "Computer applications" },
    { icon: LuCircleCheck, value: "End-to-end", label: "Product delivery", note: "From API to interface" },
  ];

  return (
    <section id="home" className="relative flex min-h-[calc(100svh-5rem)] scroll-mt-20 flex-col justify-center overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <div
          ref={heroRef}
          className={`grid items-center gap-12 transition-all duration-700 ease-out lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 ${
            heroVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="order-2 text-center lg:order-1 lg:text-left">
            {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/[0.07] px-3.5 py-2 text-xs font-medium text-teal-700 dark:text-teal-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Full-Stack Developer · Kathmandu, Nepal
            </div> */}
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl md:text-6xl xl:text-7xl">
              Dharmendra
              <span className="block text-teal-600 dark:text-teal-400">Kumar Ram</span>
            </h1>
            <p className={`mx-auto mt-5 max-w-2xl text-base leading-7 sm:text-lg lg:mx-0 ${isDark ? "text-neutral-400" : "text-slate-600"}`}>
              Building web applications and RESTful APIs with Python, Django, Java, and Grails, alongside React interfaces backed by MySQL. Currently at <span className="font-semibold text-slate-800 dark:text-neutral-200">National Incubation &amp; Research Center (NIRC)</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection("portfolio")}
                className="group inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-teal-600/30"
              >
                Explore my work <LuArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={downloadCV}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                  isDark ? "border-white/10 bg-white/[0.04] text-neutral-100 hover:border-teal-500/40 hover:bg-white/[0.07]" : "border-slate-200 bg-white text-slate-800 shadow-sm hover:border-teal-500/40 hover:bg-slate-50"
                }`}
              >
                <LuDownload className="text-teal-600 dark:text-teal-400" /> Download resume
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-500/5 hover:text-teal-600 dark:text-neutral-300 dark:hover:text-teal-300"
              >
                <LuMail /> Get in touch
              </button>
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-none">
            <div className="relative mx-auto aspect-[4/4.25] max-w-[370px] rounded-[2rem] border border-slate-200 bg-gradient-to-br from-teal-500/15 via-white to-cyan-500/10 p-3 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:from-teal-500/15 dark:via-[#17191b] dark:to-cyan-500/10 dark:shadow-black/30 sm:p-4 lg:rotate-2">
              <div className="h-full overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-[#111315] lg:-rotate-2">
                <img src={user} alt="Dharmendra Kumar Ram" loading="eager" className="h-full w-full object-cover object-top" />
              </div>

            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          className={`mt-20 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-7 transition-all delay-150 duration-700 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4 ${
            statsVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {stats.map(({ icon: Icon, value, label, note }) => (
            <div key={label} className={`flex items-start gap-3 rounded-2xl border p-4 ${isDark ? "border-white/[0.07] bg-white/[0.025]" : "border-slate-200/80 bg-white/80 shadow-sm"}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400"><Icon className="h-5 w-5" /></span>
              <div className="min-w-0">
                <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-neutral-200">{label}</p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-neutral-500">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
