import { motion } from "framer-motion";
import { FaGraduationCap, FaUniversity, FaTools, FaBuilding } from "react-icons/fa";
import { GiCrane } from "react-icons/gi";

const data = [
  {
    title: "BE Civil Engineering",
    place: "VTU Affiliated College",
    year: "2019 - 2023",
  },
  {
    title: "Diploma in Civil Engineering",
    place: "Government Polytechnic",
    year: "2016 - 2019",
  },
  {
    title: "ITI Draughtsman Civil",
    place: "Industrial Training Institute",
    year: "2015 - 2016",
  },
];

const Educationcomponents = () => {
  return (
    <section
      id="Education"
      className="relative py-20 px-6 overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100"
    >
      {/* 🔥 BACKGROUND BLOBS */}
      <div className="absolute w-[350px] h-[350px] bg-blue-400/20 rounded-full blur-3xl top-[-80px] left-[-80px]" />
      <div className="absolute w-[250px] h-[250px] bg-purple-300/20 rounded-full blur-3xl bottom-[-80px] right-[-80px]" />

      {/* 🏗️ FLOATING ICONS */}
      <FaUniversity className="absolute text-blue-500 text-5xl top-10 left-10 opacity-20 animate-bounce" />
      <GiCrane className="absolute text-gray-600 text-6xl bottom-20 left-20 opacity-20 animate-pulse" />
      <FaTools className="absolute text-indigo-500 text-5xl top-20 right-20 opacity-20 animate-bounce" />
      <FaBuilding className="absolute text-purple-500 text-6xl bottom-24 right-16 opacity-20 animate-pulse" />

      {/* 🏗️ FLOATING IMAGE */}
      <motion.img
        src="/animation/ccivil.png"
        className="absolute left-10 top-1/2 -translate-y-1/2 w-48 opacity-20 hidden md:block"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-12 max-w-md mx-auto"
      >
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text">
          Academic Background
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Education
        </p>
      </motion.div>

      {/* TIMELINE (compact) */}
      <div className="max-w-3xl mx-auto border-l-2 border-blue-200 pl-5 space-y-8 relative z-10">
        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="relative"
          >
            {/* DOT */}
            <div className="absolute -left-[28px] top-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>

            {/* CARD */}
            <div className="bg-white/70 backdrop-blur-md p-4 rounded-xl border shadow-md hover:shadow-lg transition">

              {/* TITLE */}
              <div className="flex items-center gap-2 mb-1">
                <FaGraduationCap className="text-blue-600 text-lg" />
                <h3 className="font-semibold text-blue-600 text-sm">
                  {item.title}
                </h3>
              </div>

              {/* PLACE */}
              <p className="text-gray-600 text-xs">
                {item.place}
              </p>

              {/* YEAR */}
              <p className="text-gray-400 text-xs mt-1">
                {item.year}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Educationcomponents;