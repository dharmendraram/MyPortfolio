import React, { useEffect, useState } from "react";
import { navItems } from "../data/data.jsx";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [isActive, setOnActive] = useState("home");
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("main section[id]");
      let currentSection = "home";
      sections.forEach((section)=>{
        const { top, bottom } = section.getBoundingClientRect();
        if (top <= 180 && bottom > 180) {
          currentSection = section.id;
        }
      })
      setOnActive(currentSection);
  
    }
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (id) => {
    const element = document.getElementById(id);
    setOnActive(id);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 88,
        behavior: "smooth",
      })
      
    }
  }
  // fixed bottom-4 left-1/2 py-1 transform -translate-x-1/2 z-50 lg:w-1/4 md:w-1/2 sm:1-1/2 w-10/12 bg-white/10 border border-white/20 rounded-full flex justify-center shadow-xl transition-all
  return (
    <nav aria-label="Primary navigation" className={`fixed 
             bottom-4 left-1/2 -translate-x-1/2 z-50 p-1.5
             lg:top-4 lg:bottom-auto lg:left-1/2 lg:right-auto lg:-translate-x-1/2
             w-[min(92%,420px)] lg:w-auto
             rounded-2xl flex justify-center shadow-xl backdrop-blur-xl transition-all ${
               isDark 
                 ? 'bg-[#17191b]/90 border border-white/10 shadow-black/25'
                 : 'bg-white/90 border border-slate-200/80 shadow-slate-900/10'
             }`}>
      <ul className={`w-full flex justify-around items-center ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        {navItems.map((item, index) => (
          <li
            key={item.id || index}
            className="cursor-pointer hover:text-white/100 transition-all"
          >
            <button onClick={() => handleClick(item.id)}
                className={`flex items-center justify-center gap-2 cursor-pointer px-3.5 h-10 rounded-xl transition-all duration-300 ${
                isActive === item.id
                  ? "bg-teal-600 text-white"
                  : isDark 
                    ? "hover:bg-white/10 text-neutral-300" 
                    : "hover:bg-gray-900/5 text-gray-600"
              }`} title={item.title} aria-label={item.title} aria-current={isActive === item.id ? "location" : undefined}
            >
              <span className="text-base">{item.icon}</span>
              <span className="hidden lg:inline text-xs font-semibold uppercase tracking-wider">{item.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
