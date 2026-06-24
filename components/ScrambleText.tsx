"use client";

import { useRef } from "react";

const letters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export default function ScrambleText({
  text,
}: {
  text: string;
}) {
  const interval = useRef<NodeJS.Timeout | null>(null);

  const handleMouseOver = (
    e: React.MouseEvent<HTMLSpanElement>
  ) => {
    let iteration = 0;

    if (interval.current) {
      clearInterval(interval.current);
    }

    interval.current = setInterval(() => {
      e.currentTarget.innerText = text
        .split("")
        .map((letter, index) => {
          if (index < iteration) {
            return text[index];
          }

          return letters[
            Math.floor(Math.random() * letters.length)
          ];
        })
        .join("");

      if (iteration >= text.length) {
        clearInterval(interval.current!);
      }

      iteration += 1 / 3;
    }, 30);
  };

  return (
    <span onMouseOver={handleMouseOver}>
      {text}
    </span>
  );
}