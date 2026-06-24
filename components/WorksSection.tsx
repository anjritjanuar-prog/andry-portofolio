import Image from "next/image";
import Link from "next/link";
import { getWorks } from "@/lib/works";

const layoutStyles = [
  ["md:col-span-8", "aspect-[1.5/1]", "(max-width: 767px) 100vw, 66vw"],
  ["md:col-span-4 md:mt-40", "aspect-[4/5]", "(max-width: 767px) 100vw, 34vw"],
  [
    "md:col-span-5 md:col-start-2 md:-mt-10",
    "aspect-[2/3]",
    "(max-width: 767px) 100vw, 42vw",
  ],
  [
    "md:col-span-6 md:col-start-7 md:mt-28",
    "aspect-[16/10]",
    "(max-width: 767px) 100vw, 50vw",
  ],
  ["md:col-span-4 md:col-start-1", "aspect-[4/5]", "(max-width: 767px) 100vw, 34vw"],
  [
    "md:col-span-7 md:col-start-6 md:-mt-16",
    "aspect-[1.45/1]",
    "(max-width: 767px) 100vw, 58vw",
  ],
];

export default async function WorksSection() {
  const projects = await getWorks();

  return (
    <section id="works" className="overflow-hidden bg-[#f3f3ef] px-5 py-20 text-black md:px-12 md:py-28">
      <div className="mb-14 grid grid-cols-2 items-end border-t border-black pt-3 font-mono text-xs uppercase md:mb-24 md:grid-cols-12">
        <p className="md:col-span-3">Selected works / 2024-26</p>
        <p className="text-right md:col-span-3 md:col-start-10">Scroll to explore</p>
        <h2 className="font-textan col-span-2 mt-12 text-[clamp(5rem,17vw,15rem)] uppercase leading-[0.67] md:col-span-12 md:mt-16">
          Works
        </h2>
      </div>

      <div className="relative grid gap-x-6 gap-y-20 md:grid-cols-12 md:gap-y-28">
        <p
          aria-hidden="true"
          className="font-textan pointer-events-none absolute right-[-0.15em] top-[31%] hidden text-[11rem] uppercase leading-none text-[#ff3b30] md:block [writing-mode:vertical-rl]"
        >
          Selected
        </p>

        {projects.slice(0, 6).map((project, index) => {
          const [className, frameClassName, sizes] = layoutStyles[index % layoutStyles.length];

          return (
            <Link
              key={project.id}
              href={`/works/${project.id}`}
              className={`group block ${className}`}
            >
              <div className={`relative overflow-hidden bg-black ${frameClassName}`}>
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes={sizes}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <span className="font-textan absolute left-3 top-3 z-10 text-5xl leading-none text-white mix-blend-difference md:text-7xl">
                  {project.number}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-[1fr_auto] gap-4 border-t border-black pt-3">
                <div>
                  <h3 className="font-textan text-4xl uppercase leading-[0.85] md:text-6xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase">{project.roles.join(" / ")}</p>
                </div>
                <div className="text-right font-mono text-xs uppercase">
                  <p>({project.year})</p>
                  <p className="mt-2 opacity-60">Open case</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-24 flex flex-wrap items-center gap-2 border-y border-black py-4 font-mono text-[10px] uppercase md:mt-36 md:gap-4 md:text-xs">
        <span className="h-3 w-3 shrink-0 bg-[#ff3b30]" />
        <p className="leading-tight md:whitespace-nowrap">Identity / Digital / Illustration / Experiences</p>
        <span className="h-px flex-1 bg-black" />
        <span className="shrink-0">{String(projects.length).padStart(2, "0")} projects</span>
        <Link
          href="/works"
          className="shrink-0 border border-black px-3 py-2 transition-colors hover:bg-black hover:text-white"
        >
          Full archive
        </Link>
      </div>
    </section>
  );
}
