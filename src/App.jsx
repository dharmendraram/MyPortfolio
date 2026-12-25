import React, { Fragment, useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialIcon from "./components/SocialIcon";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import { ExperienceProvider } from "./context/ExperienceContext";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";

const isAdminHash = (hash) => {
  const clean = (hash || "").replace(/^#\/?/, "").toLowerCase();
  return clean === "admin" || clean === "login";
};

const PageLoader = ({ isDark }) => (
  <div
    className={`fixed inset-0 z-[100] grid place-items-center overflow-hidden ${isDark ? "bg-[#0c0e14] text-white" : "bg-[#f8fafc] text-slate-900"}`}
    role="status"
    aria-live="polite"
    aria-label="Loading portfolio"
  >
    <div className="absolute inset-0" aria-hidden="true" />
    <div className="relative flex flex-col items-center">
      <div className="grid h-20 w-20 place-items-center rounded-full border border-teal-500/40" aria-hidden="true">
        <span className="font-semibold text-xl tracking-tight text-teal-500">DR</span>
      </div>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-teal-500 dark:text-teal-300">Preparing portfolio</p>
      <div className={`mt-4 h-px w-40 overflow-hidden ${isDark ? "bg-white/10" : "bg-slate-300"}`} aria-hidden="true">
        <div className="h-full w-1/2 animate-[loader-scan_1.4s_ease-in-out_infinite] bg-teal-500" />
      </div>
    </div>
  </div>
);

const AppContent = () => {
  const { isDark } = useTheme();
  const { isAuthenticated, isLoading } = useAuth();
  const [isAdminView, setIsAdminView] = useState(() =>
    isAdminHash(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(isAdminHash(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToAdmin = () => {
    window.location.hash = "#admin";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToPortfolio = () => {
    if (window.location.hash) {
      window.history.pushState(
        "",
        document.title,
        window.location.pathname + window.location.search
      );
    }
    setIsAdminView(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) return <PageLoader isDark={isDark} />;

  // Render Admin View if on #admin or #login route
  if (isAdminView) {
    if (isAuthenticated) {
      return <AdminDashboard onBackToPortfolio={navigateToPortfolio} />;
    }
    return <AdminLogin onBackToPortfolio={navigateToPortfolio} />;
  }

  // Render Public Portfolio
  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 font-sans selection:bg-teal-500/20 selection:text-teal-300 ${
        isDark ? "bg-[#111315] text-neutral-100" : "bg-[#f7f7f5] text-slate-800"
      }`}
    >
      <Navbar />
      <SocialIcon />

      <main className="relative z-10 pt-6 sm:pt-18">
        <Home />
        <About />
        <Skills />
        <Experience />
        <Portfolio />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer onNavigateToAdmin={navigateToAdmin} />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Fragment>
      <ThemeProvider>
        <AuthProvider>
          <PortfolioProvider>
            <ExperienceProvider>
              <AppContent />
            </ExperienceProvider>
          </PortfolioProvider>
        </AuthProvider>
      </ThemeProvider>
    </Fragment>
  );
};

export default App;
