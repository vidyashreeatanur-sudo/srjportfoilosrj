import { motion } from "framer-motion";
import { Player } from "@lottiefiles/react-lottie-player";
import { useEffect, useState } from "react";

const Navbar = () => {
  const menu = ["About", "Experience", "Skills", "Education", "Contact"];

  const [dark, setDark] = useState(false);

  // ✅ Load theme on start
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") === "dark";
    setDark(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme);
  }, []);

  // ✅ Toggle theme
  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-white/30 dark:bg-black/30 backdrop-blur-xl border-b border-white/20 dark:border-gray-700 shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <a
          href="#About"
          className="flex items-center gap-3 text-2xl font-['Pacifico'] text-gray-800 dark:text-white hover:scale-105 transition"
        >
          <img
            src="/logo/logo.jpg"
            alt="logo"
            className="w-10 h-10 rounded-full object-cover border border-blue-500 shadow"
          />
          Sachin RJ
        </a>

        {/* MENU */}
        <div className="hidden md:flex gap-8 items-center">

          {menu.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative group text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* 🌙☀️ Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-10 h-10 flex items-center justify-center"
          >
            {/* Moon */}
            <i
              className={`ri-moon-line text-xl text-slate-600 dark:text-slate-300 absolute transition-all duration-500 ${
                dark ? "-rotate-90 opacity-0" : "rotate-0 opacity-100"
              }`}
            ></i>

            {/* Sun */}
            <i
              className={`ri-sun-line text-xl text-amber-500 absolute transition-all duration-500 ${
                dark ? "rotate-0 opacity-100" : "rotate-90 opacity-0"
              }`}
            ></i>
          </button>

        </div>

      </div>
    </motion.nav>
  );
};

export default Navbar;