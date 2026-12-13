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

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      2600,
    );
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span className="inline-grid align-baseline">
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== index}
          className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-500 ease-out ${
            i === index
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2.5 opacity-0"
          } ${className}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
