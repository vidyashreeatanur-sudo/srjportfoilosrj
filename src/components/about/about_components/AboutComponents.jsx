import { motion } from "framer-motion";
import { FaHardHat, FaTools, FaBuilding } from "react-icons/fa";
import { GiCrane } from "react-icons/gi";

const AboutComponents = () => {

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/sachin-junjarwad-cv.docx";
    link.download = "Sachin-Junjarwad-CV.docx";
    link.click();
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 bg-gradient-to-br from-blue-100 via-white to-indigo-100">

        {/* 🔥 BACKGROUND BLOBS */}
        <div className="absolute w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />
        <div className="absolute w-[300px] h-[300px] bg-purple-300/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

        {/* 🏗️ FLOATING ICONS */}
        <FaHardHat className="absolute text-yellow-400 text-5xl top-10 left-10 opacity-30 animate-bounce" />
        <GiCrane className="absolute text-gray-600 text-6xl bottom-20 left-20 opacity-20 animate-pulse" />
        <FaTools className="absolute text-blue-500 text-5xl top-20 right-20 opacity-20 animate-bounce" />
        <FaBuilding className="absolute text-indigo-500 text-6xl bottom-24 right-16 opacity-20 animate-pulse" />

        {/* 🏗️ LEFT IMAGE */}
        <motion.div
          className="absolute left-5 top-1/2 -translate-y-1/2 hidden md:block"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <img src="/animation/ccivil.png" className="w-64 opacity-70" />
        </motion.div>

        {/* 🏗️ BOTTOM VIDEO */}
        <motion.div
          className="absolute bottom-10 left-1/4 hidden md:block"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <video
            src="/animation/construction.mp4"
            autoPlay
            loop
            muted
            className="w-40 opacity-70"
          />
        </motion.div>

        {/* 🏗️ EXTRA CENTER IMAGE */}
        <motion.div
          className="absolute bottom-20 right-1/4 hidden md:block"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <img src="/animation/civil.png" className="w-32 opacity-50" />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center z-10 max-w-3xl backdrop-blur-md bg-white/60 p-8 rounded-2xl shadow-xl"
        >

          {/* ✅ SAFETY VIDEO - CARD CORNER */}
          <div className="absolute -top-6 -right-6 w-20 h-20 overflow-hidden rounded-xl shadow-lg">
            <video
              src="/animation/safety.mp4"
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          </div>

          {/* NAME */}
          <h1 className="text-5xl md:text-6xl font-['Pacifico'] tracking-wide">
            <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Sachin Junjarwad
            </span>
          </h1>

          {/* ROLE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 text-lg text-gray-700 font-medium flex items-center justify-center gap-2"
          >
            <FaHardHat className="text-yellow-500 text-xl animate-bounce" />
            Civil Engineer | Available for Work 🚧
          </motion.p>

          {/* ✅ STATUS BADGE */}
          <div className="mt-4 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
              bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border shadow-sm
              hover:shadow-md hover:scale-105 transition">

              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute h-full w-full bg-emerald-400 rounded-full opacity-75"></span>
                <span className="relative h-2.5 w-2.5 bg-emerald-500 rounded-full"></span>
              </span>

              <span className="text-sm text-slate-700 dark:text-slate-300">
                Available for Opportunities
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="mt-4 text-gray-600 leading-relaxed">
            Building the future with precision and innovation. Specializing in
            structural design, project management, and construction supervision
            with 2+ years of hands-on experience.
          </p>

          {/* BUTTON */}
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <button
              onClick={handleDownload}
              className="px-8 py-3 rounded-full border border-blue-500 text-blue-600 
              hover:bg-blue-500 hover:text-white transition transform hover:scale-105"
            >
              Download CV 📄
            </button>
          </div>
        </motion.div>
      </section>

      
    </>
  );
};

export default AboutComponents;