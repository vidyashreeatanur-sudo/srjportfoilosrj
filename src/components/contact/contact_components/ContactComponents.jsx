import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaTools,
  FaBuilding,
  FaHardHat,
} from "react-icons/fa";
import { GiCrane } from "react-icons/gi";

const Contactcomponents = () => {
  // ✅ IMAGE PATHS (MUST be inside public/assets/images/)
  const images = [
    "/assets/images/srj.jpg",
    "/assets/images/srjj.jpg",
    "/assets/images/srrj.jpg",
    "/assets/images/ssrj.jpg",
    "/assets/images/sachin.jpg",
  ];

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // 🔥 AUTO SLIDE
  useEffect(() => {
    if (!open) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [open]);

  // 🔥 NAVIGATION
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section
      id="Contact"
      className="relative py-16 px-6 overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100"
    >
      {/* 🔥 PROFILE IMAGE */}
      <div className="flex justify-center mb-6">
        <img
          src="/assets/images/sachin.jpg"
          alt="profile"
          onClick={() => setOpen(true)}
          className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg cursor-pointer hover:scale-110 transition"
        />
      </div>

      {/* 🔥 BACKGROUND BLOBS */}
      <div className="absolute w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-[300px] h-[300px] bg-purple-300/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* 🏗️ FLOATING ICONS */}
      <FaHardHat className="absolute text-yellow-400 text-5xl top-10 left-10 opacity-30 animate-bounce" />
      <GiCrane className="absolute text-gray-600 text-6xl bottom-20 left-20 opacity-20 animate-pulse" />
      <FaTools className="absolute text-blue-500 text-5xl top-20 right-20 opacity-20 animate-bounce" />
      <FaBuilding className="absolute text-indigo-500 text-6xl bottom-24 right-16 opacity-20 animate-pulse" />

      {/* 🔥 HEADER */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text">
          Get In Touch
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Ready to bring your construction projects to life? Let’s discuss.
        </p>
      </div>

      {/* CONTACT CARDS */}
      <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">

        <motion.a
          href="mailto:sachinjunjarwad77@gmail.com"
          whileHover={{ scale: 1.05 }}
          className="group bg-white/70 backdrop-blur-md p-4 rounded-xl shadow border flex items-center gap-3 hover:shadow-lg"
        >
          <div className="p-2 rounded-full bg-blue-100 group-hover:bg-blue-500">
            <FaEnvelope className="text-blue-600 group-hover:text-white text-sm" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="text-sm font-medium text-gray-700">
              sachinjunjarwad77@gmail.com
            </p>
          </div>
        </motion.a>

        <motion.a
          href="tel:+917411530848"
          whileHover={{ scale: 1.05 }}
          className="group bg-white/70 backdrop-blur-md p-4 rounded-xl shadow border flex items-center gap-3 hover:shadow-lg"
        >
          <div className="p-2 rounded-full bg-green-100 group-hover:bg-green-500">
            <FaPhone className="text-green-600 group-hover:text-white text-sm" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Phone</p>
            <p className="text-sm font-medium text-gray-700">
              +91 7411530848
            </p>
          </div>
        </motion.a>

        <div className="group bg-white/70 backdrop-blur-md p-4 rounded-xl shadow border flex items-center gap-3">
          <div className="p-2 rounded-full bg-red-100">
            <FaMapMarkerAlt className="text-red-600 text-sm" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Location</p>
            <p className="text-sm font-medium text-gray-700">
              Bangalore, Karnataka
            </p>
          </div>
        </div>

        <motion.a
          href="https://www.linkedin.com/in/sachin-junjarwad-03435b357"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          className="group bg-white/70 backdrop-blur-md p-4 rounded-xl shadow border flex items-center gap-3 hover:shadow-lg"
        >
          <div className="p-2 rounded-full bg-blue-100 group-hover:bg-blue-600">
            <FaLinkedin className="text-blue-700 group-hover:text-white text-sm" />
          </div>
          <div>
            <p className="text-xs text-gray-400">LinkedIn</p>
            <p className="text-sm font-medium text-gray-700">
              View Profile
            </p>
          </div>
        </motion.a>

      </div>

      {/* 🔥 FULLSCREEN CAROUSEL */}
      {open && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50">

          {/* CLOSE */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white text-3xl"
          >
            ✕
          </button>

          {/* IMAGE (SWIPE + ANIMATION) */}
          <motion.div
            className="w-full flex justify-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => {
              if (info.offset.x < -100) nextSlide();
              if (info.offset.x > 100) prevSlide();
            }}
          >
            <motion.img
              key={index}
              src={images[index]}
              alt="gallery"
              className="max-h-[80vh] rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          {/* LEFT */}
          <button onClick={prevSlide} className="absolute left-6 text-white text-4xl">
            ‹
          </button>

          {/* RIGHT */}
          <button onClick={nextSlide} className="absolute right-6 text-white text-4xl">
            ›
          </button>

          {/* DOTS */}
          <div className="absolute bottom-8 flex gap-2">
            {images.map((_, i) => (
              <div
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full cursor-pointer transition ${
                  i === index ? "bg-white scale-125" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div className="mt-8 text-center text-gray-500 text-xs">
        Made with ❤️ using React
      </div>
    </section>
  );
};

export default Contactcomponents;