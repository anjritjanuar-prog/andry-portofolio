"use client";

import Image from "next/image";
import { useState } from "react";

const slides = [
  {
    image: "/project/project-1.png",
    title: "Bener Bareng Zine",
    discipline: "Editorial / Art Direction",
    year: "2026",
    position: "object-center",
  },
  {
    image: "/project/project-2.png",
    title: "Dalem Bhumi",
    discipline: "Brand Identity",
    year: "2025",
    position: "object-center",
  },
  {
    image: "/project/project-3.png",
    title: "Patchy",
    discipline: "Brand Identity / Packaging",
    year: "2025",
    position: "object-center",
  },
  {
    image: "/project/project-4.png",
    title: "Pappilo",
    discipline: "Hospitality / Visual Identity",
    year: "2024",
    position: "object-center",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  const previousSlide = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  const slide = slides[active];

  return (
    <section aria-label="Featured projects" className="bg-white px-5 pb-14 pt-24 text-black md:px-12 md:pb-24 md:pt-36">
      <div className="mb-5 grid grid-cols-2 items-end border-t border-black pt-3 md:grid-cols-12">
        <h1 className="font-textan text-5xl uppercase leading-[0.75] md:col-span-5 md:text-8xl">
          Andry
        </h1>
        <p className="text-right font-mono text-[10px] uppercase md:col-span-3 md:col-start-10 md:text-xs">
          Multidisciplinary designer
          <br />
          Indonesia / GMT+7
        </p>
      </div>

      <div className="group relative h-[64svh] min-h-[24rem] overflow-hidden bg-black sm:min-h-[31rem] md:h-[72svh] md:max-h-[50rem]">
        <Image
          key={slide.image}
          src={slide.image}
          alt={`${slide.title} featured project`}
          fill
          preload
          sizes="100vw"
          className={`object-cover ${slide.position} animate-[slider-enter_600ms_ease-out] motion-reduce:animate-none`}
        />

        <div className="absolute inset-x-4 bottom-5 z-10 text-white mix-blend-difference md:inset-x-7 md:bottom-7">
          <p className="mb-3 font-mono text-[10px] uppercase md:text-xs">
            Featured project / {slide.year}
          </p>
          <p className="font-textan max-w-[92%] text-5xl uppercase leading-[0.76] sm:text-6xl md:text-8xl md:leading-[0.72] lg:text-[9rem]">
            {slide.title}
          </p>
        </div>

        <div className="absolute right-4 top-4 z-20 flex border border-white bg-black/20 text-white backdrop-blur-sm md:right-7 md:top-7">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous project"
            title="Previous project"
            className="grid h-12 w-12 place-items-center border-r border-white text-2xl transition-colors hover:bg-white hover:text-black md:h-14 md:w-14"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next project"
            title="Next project"
            className="grid h-12 w-12 place-items-center text-2xl transition-colors hover:bg-white hover:text-black md:h-14 md:w-14"
          >
            &rarr;
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-5 md:grid-cols-12 md:items-start">
        <div className="flex items-center gap-3 md:col-span-4">
          <span className="font-mono text-xs">0{active + 1}</span>
          <div className="h-px flex-1 bg-black/20">
            <div
              className="h-px bg-black transition-[width] duration-500"
              style={{ width: `${((active + 1) / slides.length) * 100}%` }}
            />
          </div>
          <span className="font-mono text-xs">0{slides.length}</span>
        </div>

        <p className="font-mono text-[10px] uppercase md:col-span-3 md:col-start-6 md:text-xs">
          {slide.discipline}
        </p>

        <div className="flex justify-between border-t border-black md:col-span-3 md:col-start-10 md:border-t-0">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.title}`}
              aria-current={active === index ? "true" : undefined}
              className={`pt-2 font-mono text-xs transition-opacity md:pt-0 ${
                active === index ? "opacity-100" : "opacity-30 hover:opacity-100"
              }`}
            >
              0{index + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
