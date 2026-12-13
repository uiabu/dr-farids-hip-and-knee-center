"use client";

import { useEffect, useState } from "react";

export default function RotatingWord({
  words,
  className = "",
}: {
  words: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      const swap = setTimeout(() => {
        setIndex((current) => (current + 1) % words.length);
        setVisible(true);
      }, 320);
      return () => clearTimeout(swap);
    }, 2600);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span
      className={`inline-block transition-all duration-300 ease-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      } ${className}`}
    >
      {words[index]}
    </span>
  );
}
