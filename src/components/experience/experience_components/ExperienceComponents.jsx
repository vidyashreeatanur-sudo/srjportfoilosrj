import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";
import { FaHardHat, FaTools, FaBuilding } from "react-icons/fa";
import { GiCrane } from "react-icons/gi";

const data = [
  {
    role: "Site Engineer",
    company: "VRAMPS Ingenious Pvt Ltd",
    year: "2023 - Present",
    description:
      "Leading construction projects from planning to execution. Managing site operations, coordinating with contractors, and ensuring quality standards.",
  },
  {
    role: "Site Supervisor",
    company: "Svamitva Constructions",
    year: "2022 - 2023",
    description:
      "Supervised daily construction activities, monitored progress, and ensured adherence to safety protocols and building codes.",
  },
  {
    role: "Site Supervisor",
    company: "Havaragi Constructions",
    year: "2021 - 2022",
    description:
      "Handled site coordination, material management, inspections, and maintained daily progress records for residential projects.",
  },
];

const Experiencecomponents = () => {
  return (
    <section
      id="Experience"
      className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100"
    >
      {/* BACKGROUND BLOBS */}
      <div className="absolute w-[350px] h-[350px] bg-blue-400/20 rounded-full blur-3xl top-[-80px] left-[-80px]" />
      <div className="absolute w-[250px] h-[250px] bg-purple-300/20 rounded-full blur-3xl bottom-[-80px] right-[-80px]" />

      {/* FLOATING ICONS */}
      <FaHardHat className="absolute text-yellow-400 text-4xl top-10 left-10 opacity-30 animate-bounce" />
      <GiCrane className="absolute text-gray-600 text-5xl bottom-20 left-20 opacity-20 animate-pulse" />
      <FaTools className="absolute text-blue-500 text-4xl top-20 right-20 opacity-20 animate-bounce" />
      <FaBuilding className="absolute text-indigo-500 text-5xl bottom-24 right-16 opacity-20 animate-pulse" />

      {/* HEADER (🔥 COMPACT + ANIMATION) */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 max-w-md mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, letterSpacing: "10px" }}
          whileInView={{ opacity: 1, letterSpacing: "1px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          Career Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-500 text-sm mt-1"
        >
          Professional Experience
        </motion.p>
      </motion.div>

      {/* TIMELINE (🔥 WIDTH REDUCED) */}
      <div className="max-w-3xl mx-auto border-l-2 border-blue-200 pl-5 space-y-8 relative z-10">
        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.2 }}
            className="relative group"
          >
            {/* DOT */}
            <div className="absolute -left-[28px] top-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>

            {/* CARD */}
            <div className="relative bg-white/70 backdrop-blur-md p-4 rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300">

              {/* CORNER VIDEO */}
              <div className="absolute -top-4 -right-4 w-14 h-14 rounded-lg overflow-hidden shadow">
                <video
                  src="/animation/safety.mp4"
                  autoPlay
                  loop
                  muted
                  className="w-full h-full object-cover"
                />
              </div>

              {/* ROLE */}
              <div className="flex items-center gap-2 mb-1">
                <Briefcase className="text-blue-600" size={18} />
                <h3 className="font-semibold text-base text-blue-600">
                  {item.role}
                </h3>
              </div>

              {/* COMPANY */}
              <div className="flex items-center gap-2 text-gray-600 text-xs">
                <Building2 size={14} />
                <span>{item.company}</span>
              </div>

              {/* YEAR */}
              <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                <Calendar size={14} />
                <span>{item.year}</span>
              </div>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-xs leading-relaxed">
                {item.description}
              </p>

              {/* HOVER VIDEO */}
              <video
                autoPlay
                loop
                muted
                className="mt-2 w-28 rounded-md opacity-0 group-hover:opacity-100 transition duration-300"
              >
                <source src="/animation/civil-working.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experiencecomponents;