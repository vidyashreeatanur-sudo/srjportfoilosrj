// src/hooks/useTyping.js

import { useState, useEffect } from "react";

const roles = [
  "Available for Work",
  "Civil Engineer",
  "Site Engineer",
  "Project Manager",
];

export const useTyping = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(roles[index].slice(0, i++));
      if (i > roles[index].length) {
        clearInterval(interval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % roles.length);
        }, 1200);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [index]);

  return text;
};