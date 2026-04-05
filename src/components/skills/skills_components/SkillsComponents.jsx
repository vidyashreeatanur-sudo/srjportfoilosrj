import { motion } from "framer-motion";
import { FaDraftingCompass, FaTools, FaBuilding } from "react-icons/fa";
import { GiCrane } from "react-icons/gi";

const skills = [
  { name: "AutoCAD", short: "CAD", level: 95 },
  { name: "Revit Architecture", short: "REV", level: 90 },
  { name: "Cost Estimation", short: "COST", level: 85 },
  { name: "Project Management", short: "PM", level: 88 },
  { name: "Material Management", short: "MAT", level: 82 },
  { name: "Site Supervision", short: "SITE", level: 90 },
];

const Skillscomponents = () => {
  return (
    <section
      id="Skills"
      className="relative py-20 px-6 overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100"
    >
      {/* BACKGROUND BLOBS */}
      <div className="absolute w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-[300px] h-[300px] bg-purple-300/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* FLOATING ICONS */}
      <GiCrane className="absolute text-gray-600 text-6xl bottom-20 left-20 opacity-20 animate-pulse" />
      <FaTools className="absolute text-blue-500 text-5xl top-20 right-20 opacity-20 animate-bounce" />
      <FaBuilding className="absolute text-indigo-500 text-6xl bottom-24 right-16 opacity-20 animate-pulse" />

      {/* FLOATING IMAGE */}
      <motion.img
        src="/animation/ccivil.png"
        className="absolute left-10 top-1/2 -translate-y-1/2 w-52 opacity-20 hidden md:block"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* FLOATING VIDEO */}
      <motion.video
        src="/animation/construction.mp4"
        autoPlay
        loop
        muted
        className="absolute bottom-10 right-1/4 w-40 opacity-20 hidden md:block"
        animate={{ x: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-12 max-w-md mx-auto"
      >
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text">
          Expertise
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Technical Skills
        </p>
      </motion.div>

      {/* SKILLS GRID */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto relative z-10">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white/70 backdrop-blur-md p-5 rounded-xl shadow-lg border"
          >
            {/* TOP */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FaDraftingCompass className="text-blue-500 text-xl" />
                <span className="font-medium text-gray-700 text-sm">
                  {skill.name}
                </span>
              </div>

              <span className="text-xs font-semibold text-blue-600">
                {skill.level}%
              </span>
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              />
            </div>

            {/* SHORT CODE */}
            <div className="mt-2 text-[10px] text-gray-400 tracking-widest">
              {skill.short}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skillscomponents;