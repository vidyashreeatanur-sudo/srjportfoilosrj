// components/common/Background.jsx

import { motion } from "framer-motion";

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      {/* 🌈 GRADIENT BLOBS */}
      <div className="absolute w-125 h-125 bg-blue-400/20 rounded-full blur-3xl -top-25 -left-25 animate-pulse" />
      <div className="absolute w-100 h-100 bg-yellow-300/20 rounded-full blur-3xl -bottom-25 -right-25 animate-pulse" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      {/* 🎥 BACKGROUND VIDEOS (VERY LIGHT + LOOP) */}

      {/* LEFT TOP */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-10 left-10 w-28 opacity-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <source src="/animation/construction.mp4" type="video/mp4" />
      </motion.video>

      {/* RIGHT TOP */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-16 right-16 w-24 opacity-10"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        <source src="/animation/safety.mp4" type="video/mp4" />
      </motion.video>

      {/* CENTER LEFT */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-1/4 bottom-20 w-32 opacity-10"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <source src="/animation/civil-working.mp4" type="video/mp4" />
      </motion.video>

      {/* RIGHT CENTER */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        className="absolute right-1/4 top-1/2 w-28 opacity-10"
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      >
        <source src="/animation/civil-engineer.mp4" type="video/mp4" />
      </motion.video>

      {/* 🖼️ STATIC ICONS (PNG FLOATING) */}

      <motion.img
        src="/animation/ccivil.png"
        className="absolute bottom-10 left-10 w-20 opacity-20"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.img
        src="/animation/civil.png"
        className="absolute top-1/3 right-10 w-20 opacity-20"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

    </div>
  );
};

export default Background;