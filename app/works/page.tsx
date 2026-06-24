import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/header";
import { getWorks } from "@/lib/works";

const filters = ["Identity", "Editorial", "Packaging", "Web", "Illustration", "Art Direction"];

export const metadata: Metadata = {
  title: "Works",
  description:
    "Selected works by Andry Januaris T across brand identity, editorial design, packaging, hospitality, and visual systems.",
};

export const dynamic = "force-dynamic";

export default async function WorksPage() {
  const projects = await getWorks();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black text-white">
        <section className="px-5 pb-10 pt-32 md:px-12 md:pb-16 md:pt-44">
          <div className="grid border-t border-white/50 pt-3 font-mono text-[10px] uppercase text-white/60 md:grid-cols-12 md:text-xs">
            <p className="md:col-span-3">Works / Selected archive</p>
            <p className="mt-1 md:col-span-4 md:col-start-9 md:mt-0 md:text-right">
              Identity / Editorial / Visual systems
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-6">
            <h1 className="font-textan min-w-0 text-[4rem] uppercase leading-[0.72] text-[#d7ff38] sm:text-[6rem] sm:leading-[0.68] md:col-span-8 md:text-[11rem] lg:text-[15rem]">
              Project
              <br />
              Index
            </h1>
            <div className="min-w-0 border-t border-white/50 pt-3 md:col-span-4 md:mt-4">
              <p className="text-xl font-black leading-tight sm:text-2xl md:text-4xl">
                A compact archive of identity, editorial, packaging, hospitality, and visual
                direction work.
              </p>
              <div className="mt-10 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <span
                    key={filter}
                    className="border border-white/50 px-3 py-2 font-mono text-[10px] uppercase text-white/70"
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/40">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/works/${project.id}`}
              className="group grid min-h-[25rem] min-w-0 border-b border-white/40 last:border-b-0 md:grid-cols-[34vw_1fr]"
            >
              <div className="px-5 py-5 md:px-12 md:py-6">
                <div className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/40 pt-3 md:sticky md:top-36">
                  <p className="font-mono text-xs text-white/60">[{project.number}]</p>
                  <div>
                    <h2 className="font-textan text-5xl uppercase leading-[0.78] md:text-7xl">
                      {project.title}
                    </h2>
                    <div className="mt-5 grid gap-2 font-mono text-[10px] uppercase text-white/60 md:grid-cols-2 md:text-xs">
                      <span>Client / {project.client}</span>
                      <span>Year / {project.year}</span>
                      <span className="md:col-span-2">Role / {project.roles.join(" / ")}</span>
                    </div>
                    <p className="mt-8 max-w-sm text-sm font-bold leading-tight text-white/70">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative min-w-0 overflow-hidden px-5 pb-8 md:px-0 md:py-8 md:pr-8">
                <div className="grid min-h-[22rem] grid-cols-12 items-center gap-3 md:min-h-[28rem] md:gap-5">
                  <div className="relative col-span-8 aspect-[1.18/1] overflow-hidden border border-white/30 bg-[#111] md:col-span-5">
                    <Image
                      src={project.image}
                      alt={`${project.title} main preview`}
                      fill
                      sizes="(max-width: 767px) 66vw, 32vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative col-span-4 aspect-square overflow-hidden border border-white/30 bg-[#111] md:col-span-3 md:self-start">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 34vw, 18vw"
                      className="object-cover object-left grayscale transition duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="relative col-span-6 aspect-[16/9] overflow-hidden border border-white/30 bg-[#111] md:col-span-4 md:self-end">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 50vw, 22vw"
                      className="object-cover object-bottom saturate-150 transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="col-span-6 self-end border-y border-white/40 py-3 font-mono text-[10px] uppercase text-white/60 md:col-span-8">
                    <div className="flex justify-between gap-4">
                      <span>Archive ref / A26-{project.number}</span>
                      <span>Open case</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section className="px-5 py-16 md:px-12 md:py-24">
          <div className="grid gap-8 border-t border-white/50 pt-3 md:grid-cols-12">
            <p className="font-mono text-xs uppercase text-white/60 md:col-span-3">Next archive</p>
            <p className="text-3xl font-black leading-tight md:col-span-7 md:text-6xl">
              More case-study pages can be added one by one when the project stories, credits, and
              assets are ready.
            </p>
            <Link
              href="/contact"
              className="self-start border border-white px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-white hover:text-black md:col-span-2 md:justify-self-end"
            >
              Start project
            </Link>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
