import React from "react";
import { motion } from "framer-motion";
import {
  FaHardHat,
  FaProjectDiagram,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";

const AboutMe = () => {
  return (
    <section className="relative min-h-screen px-6 py-16 bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">

      {/* 🔥 BACKGROUND ANIMATIONS */}
      <motion.img
        src="/animation/ccivil.png"
        className="absolute left-10 top-1/3 w-52 opacity-20 hidden md:block"
        animate={{ y: [0, -30, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.img
        src="/animation/civil.png"
        className="absolute right-10 bottom-20 w-40 opacity-20 hidden md:block"
        animate={{ y: [0, -20, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.video
        src="/animation/construction.mp4"
        autoPlay
        loop
        muted
        className="absolute left-1/4 bottom-10 w-48 opacity-20 hidden md:block"
        animate={{ x: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.video
        src="/animation/civil-engineer.mp4"
        autoPlay
        loop
        muted
        className="absolute right-20 top-1/4 w-64 opacity-20 hidden md:block"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.video
        src="/animation/civil-working.mp4"
        autoPlay
        loop
        muted
        className="absolute left-1/3 top-10 w-40 opacity-20 hidden md:block"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* MAIN CARD */}
      <div className="relative max-w-6xl mx-auto bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl">

        {/* 🟢 SAFETY VIDEO */}
        <div className="absolute -top-6 -right-6 w-20 h-20 rounded-xl overflow-hidden shadow-lg">
          <video
            src="/animation/safety.mp4"
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
          />
        </div>

        {/* 🔥 HEADINGS */}
        <div className="text-center mb-10">

          {/* MAIN HEADING */}
          <motion.h2
            className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r 
            from-blue-600 via-purple-500 via-pink-500 to-indigo-600 
            text-transparent bg-clip-text drop-shadow-lg"
            animate={{
              y: [0, -6, 0],
              letterSpacing: ["1px", "3px", "1px"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            About Me
          </motion.h2>

          {/* SUB HEADING */}
          <motion.h3
            className="text-2xl font-semibold mt-3 text-gray-700"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Building Excellence
          </motion.h3>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">

          <motion.div
            className="p-5 bg-white rounded-2xl shadow-lg flex items-start gap-4"
            whileHover={{ scale: 1.05 }}
          >
            <FaHardHat className="text-yellow-500 text-2xl mt-1" />
            <p className="text-gray-600">
              I am a dedicated Civil Engineer with a passion for creating
              sustainable and innovative infrastructure solutions.
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-white rounded-2xl shadow-lg flex items-start gap-4"
            whileHover={{ scale: 1.05 }}
          >
            <FaProjectDiagram className="text-blue-500 text-2xl mt-1" />
            <p className="text-gray-600">
              Experienced in managing projects, coordinating teams, and ensuring
              quality delivery within timelines and budgets.
            </p>
          </motion.div>

        </div>

        {/* STATS */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          {[
            { label: "Experience", value: "2Years", icon: <FaHardHat /> },
            { label: "Projects", value: "5+", icon: <FaProjectDiagram /> },
            { label: "Location", value: "Bangalore", icon: <FaMapMarkerAlt /> },
            { label: "Role", value: "Site Engineer", icon: <FaBuilding /> },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-4 rounded-xl bg-white shadow flex flex-col items-center gap-2"
              whileHover={{ scale: 1.1 }}
            >
              <div className="text-blue-500 text-2xl">{item.icon}</div>
              <h4 className="text-lg font-bold text-blue-600">{item.value}</h4>
              <p className="text-xs text-gray-500">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* 🔥 PROFESSIONAL SUMMARY */}
        <div className="mt-10 text-center">

          <motion.h3
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r 
            from-indigo-600 via-blue-500 via-purple-500 to-pink-500 
            text-transparent bg-clip-text drop-shadow-md mb-4"
            animate={{
              y: [0, -5, 0],
              letterSpacing: ["1px", "2px", "1px"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Professional Summary
          </motion.h3>

          <motion.p
            className="text-gray-600 leading-relaxed max-w-2xl mx-auto text-sm md:text-base"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Civil Engineer with 2 years of experience working as a Site Engineer
            at VRAMPS Ingenious Pvt. Ltd. Skilled in managing on-site operations,
            supervising teams, and ensuring project timelines and quality standards.
          </motion.p>

        </div>

      </div>
    </section>
  );
};

export default AboutMe;