import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/header";
import { getWorkById, getWorks } from "@/lib/works";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getWorkById(id);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { id } = await params;
  const projects = await getWorks();
  const projectIndex = projects.findIndex((item) => item.id === id);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const galleryImages = (project.gallery.length > 0 ? project.gallery : [project.image]).filter(Boolean);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black text-white">
        <section className="px-5 pb-12 pt-32 md:px-12 md:pb-20 md:pt-44">
          <div className="grid border-t border-white/50 pt-3 font-mono text-[10px] uppercase text-white/60 md:grid-cols-12 md:text-xs">
            <p className="md:col-span-3">Case study / A26-{project.number}</p>
            <p className="mt-1 md:col-span-4 md:col-start-9 md:mt-0 md:text-right">
              {project.client} / {project.year}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-6">
            <h1 className="font-textan min-w-0 text-[4rem] uppercase leading-[0.72] text-[#d7ff38] sm:text-[6rem] sm:leading-[0.68] md:col-span-8 md:text-[10rem] lg:text-[13rem]">
              {project.title}
            </h1>

            <aside className="min-w-0 border-t border-white/50 pt-3 md:col-span-4 md:mt-4">
              <p className="text-xl font-black leading-tight sm:text-2xl md:text-4xl">
                {project.summary}
              </p>
              <div className="mt-10 grid gap-px bg-white/30 font-mono text-[10px] uppercase">
                <span className="bg-black p-3">Client / {project.client}</span>
                <span className="bg-black p-3">Year / {project.year}</span>
                <span className="bg-black p-3">Role / {project.roles.join(" / ")}</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-y border-white/40 px-5 py-8 md:px-12 md:py-12">
          <div className="relative aspect-[4/5] overflow-hidden border border-white/30 bg-[#111] md:aspect-[16/9]">
            <Image
              src={project.image}
              alt={`${project.title} main artwork`}
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="grid border-b border-white/40 md:grid-cols-12">
          <div className="px-5 py-10 md:col-span-4 md:px-12 md:py-14">
            <p className="border-t border-white/50 pt-3 font-mono text-xs uppercase text-white/60">
              Project notes
            </p>
            <h2 className="font-textan mt-10 text-7xl uppercase leading-[0.74] text-[#ff4f1f] md:text-9xl">
              Visual
              <br />
              System
            </h2>
          </div>

          <div className="grid gap-px bg-white/30 md:col-span-8 md:grid-cols-2">
            {[
              ["Output", project.roles.join(" / ")],
              ["Archive", `A26-${project.number}`],
              ["Direction", project.summary],
              ["Status", "Case detail can grow with more images, credits, and process notes."],
            ].map(([label, value]) => (
              <div key={label} className="bg-black p-5 md:p-8">
                <p className="font-mono text-[10px] uppercase text-white/50">{label}</p>
                <p className="mt-8 text-2xl font-black leading-tight md:text-4xl">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {galleryImages.length > 0 ? (
          <section className="border-b border-white/40 px-5 py-8 md:px-12 md:py-14">
            <div className="border-t border-white/50 pt-3 font-mono text-xs uppercase text-white/60">
              Portfolio images / {String(galleryImages.length).padStart(2, "0")} frames
            </div>

            <div className="mt-8 grid gap-5 md:mt-12 md:gap-8">
              {galleryImages.map((image, index) => (
                <figure
                  key={`${image}-${index}`}
                  className="group border border-white/30 bg-[#050505] p-2 md:p-3"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-black md:aspect-[16/10]">
                    <Image
                      src={image}
                      alt={`${project.title} portfolio frame ${index + 1}`}
                      fill
                      sizes="(max-width: 767px) 100vw, 92vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase text-white/50">
                    <span>Frame / {String(index + 1).padStart(2, "0")}</span>
                    <span>{project.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section className="px-5 py-12 md:px-12 md:py-16">
          <div className="grid gap-5 border-t border-white/50 pt-3 md:grid-cols-2">
            <Link
              href={`/works/${previousProject.id}`}
              className="group border border-white/40 p-5 transition-colors hover:bg-white hover:text-black"
            >
              <p className="font-mono text-[10px] uppercase text-white/50 group-hover:text-black/50">
                Previous
              </p>
              <p className="font-textan mt-8 text-5xl uppercase leading-[0.82]">
                {previousProject.title}
              </p>
            </Link>
            <Link
              href={`/works/${nextProject.id}`}
              className="group border border-white/40 p-5 transition-colors hover:bg-[#d7ff38] hover:text-black"
            >
              <p className="font-mono text-[10px] uppercase text-white/50 group-hover:text-black/50">
                Next
              </p>
              <p className="font-textan mt-8 text-5xl uppercase leading-[0.82]">
                {nextProject.title}
              </p>
            </Link>
          </div>

          <Link
            href="/works"
            className="mt-5 inline-block border border-white px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-white hover:text-black"
          >
            Back to works
          </Link>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
