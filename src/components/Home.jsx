import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import HeadingHero from "../utils/HeadingHero";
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
} from "react-icons/lu";

const ImageWithGlow = ({ user }) => (
  <div className="relative flex w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] items-center justify-center">
    <div className="relative z-10 h-64 w-64 sm:h-76 sm:w-76 md:h-84 md:w-84 lg:h-92 lg:w-92 overflow-hidden rounded-full border border-slate-300 dark:border-white/15">
      <img src={user} alt="Dharmendra Kumar Ram" loading="eager" className="h-full w-full object-cover object-top" />
    </div>
    {/* <span className="absolute bottom-10 left-5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm dark:border-white/15 dark:bg-[#191c1e] dark:text-slate-200">
      2+ years in software development
    </span> */}
  </div>
);

const Home = () => {
  const { isDark } = useTheme();

  const [heroRef, heroVisible] = useScrollReveal(0.15);
  const [statsRef, statsVisible] = useScrollReveal(0.15);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 72;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4.5rem)] flex flex-col justify-center pt-8 pb-10  overflow-hidden"
    >
      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12">
        <div
          ref={heroRef}
          className={`flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 transition-all duration-700 ease-out ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left Narrative Column */}
          <div className="flex-1 text-center lg:text-left">
            
            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              Dharmendra{" "}
              <span className="text-teal-500 dark:text-teal-400">Kumar Ram</span>
            </h1>

            {/* Dynamic Role Subheading */}
            <div className="mb-5">
              <HeadingHero />
            </div>

            {/* Impact Statement */}
            <p
              className={`max-w-2xl text-base sm:text-lg leading-relaxed mb-8 mx-auto lg:mx-0 ${
                isDark ? "text-neutral-300/90" : "text-slate-600"
              }`}
            >
              Full-Stack Developer at{" "}
              <span className="font-semibold text-teal-500 dark:text-teal-400">
                National Incubation &amp; Research Center (NIRC)
              </span>
              . Building web applications and RESTful APIs with Python, Django, Java, and Grails, alongside React interfaces backed by MySQL.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <button
                type="button"
                onClick={() => scrollToSection("portfolio")}
                className="group px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40  active:scale-[0.98] transition-all duration-200 flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <LuArrowRight className="text-base group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={downloadCV}
                className={`px-5 py-3 rounded-xl font-medium text-sm border backdrop-blur-md transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? "bg-white/[0.04] hover:bg-white/[0.09] text-white border-white/10 hover:border-teal-500/40 shadow-sm shadow-black/20"
                    : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-500/40 shadow-sm"
                }`}
              >
                <LuDownload className="text-teal-500 text-base" />
                <span>Download Resume (PDF)</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className={`px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? "text-neutral-300 hover:text-white hover:bg-white/5"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <LuMail className="text-base text-cyan-400" />
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          {/* Right Visual Portrait */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <ImageWithGlow user={user} />
          </div>
        </div>

        {/* High-Impact Hero Stats Strip */}
        <div
          ref={statsRef}
          className={`mt-14 pt-10 border-t border-slate-200/60 dark:border-white/10 transition-all duration-700 ease-out delay-200 ${
            statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div
              className={`p-5 rounded-lg border transition-colors duration-200 ${
                isDark
                  ? "bg-white/[0.02] border-white/10 hover:border-teal-500/40"
                  : "bg-white/80 border-slate-200/80 hover:border-teal-500/40 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <LuFolderGit2 className="text-lg" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-600 dark:text-teal-400">
                  11+
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-neutral-200">
                Live Platforms
              </p>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                Government, healthcare & web apps
              </p>
            </div>

            <div
              className={`p-5 rounded-lg border transition-colors duration-200 ${
                isDark
                  ? "bg-white/[0.02] border-white/10 hover:border-teal-500/40"
                  : "bg-white/80 border-slate-200/80 hover:border-teal-500/40 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <LuBriefcase className="text-lg" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-600 dark:text-teal-400">
                  2+ Yrs
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-neutral-200">
                Industry Experience
              </p>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                Full-stack engineering at NIRC
              </p>
            </div>

            <div
              className={`p-5 rounded-lg border transition-colors duration-200 ${
                isDark
                  ? "bg-white/[0.02] border-white/10 hover:border-teal-500/40"
                  : "bg-white/80 border-slate-200/80 hover:border-teal-500/40 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <LuGraduationCap className="text-lg" />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-600 dark:text-teal-400">
                  BCA
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-neutral-200">
                Tribhuvan University
              </p>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                Bachelor in Computer Application
              </p>
            </div>

            <div
              className={`p-5 rounded-lg border transition-colors duration-200 ${
                isDark
                  ? "bg-white/[0.02] border-white/10 hover:border-teal-500/40"
                  : "bg-white/80 border-slate-200/80 hover:border-teal-500/40 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-teal-600 dark:text-teal-400">
                  100%
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-neutral-200">
                Client Reliability
              </p>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                Clean code & scalable architectures
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
