import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/header";

const cvRows = [
  {
    year: "2025",
    title: "Remote Graphic Designer",
    meta: "Jaedals Singapore / Freelance",
    note: "Jun 2025 - Oct 2025 / 5 months",
  },
  {
    year: "2024",
    title: "Junior Graphic Designer",
    meta: "Dassein Design Bureau / Freelance",
    note: "Sep 2024 - Dec 2025 / 1 year 5 months",
  },
  {
    year: "2023",
    title: "Freelance Graphic Designer",
    meta: "Dassein Design Bureau / Freelance",
    note: "Sep 2023 - Sep 2024 / 1 year 1 month",
  },
  {
    year: "2023",
    title: "Graphic Designer",
    meta: "Serving Idea / Part Time",
    note: "Jun 2023 - Aug 2023 / 6 months",
  },
  {
    year: "2023",
    title: "Freelance Graphic Designer",
    meta: "Dassein Design Bureau / Internship",
    note: "Jan 2023 - Jun 2023 / 6 months",
  },
  {
    year: "2021",
    title: "Graphic Web Designer",
    meta: "LLDIKTI Wilayah IV / Internship",
    note: "Aug 2021 - Dec 2021 / 5 months",
  },
  {
    year: "2021",
    title: "User Interface Designer",
    meta: "Institut Teknologi Nasional / Internship",
    note: "Aug 2021 - Nov 2021 / 4 months",
  },
  {
    year: "2020",
    title: "Graphic Designer",
    meta: "Jangan Kolektif / Freelance",
    note: "Nov 2020 - Now / 5 years 1 month",
  },
];

const capabilities = [
  "Art Direction",
  "Branding",
  "Web Design",
  "UI & UX",
  "Concepting",
  "Visual Communication",
  "Printing Knowledge",
  "Merchandise Design",
  "Social Media Design",
  "Logo Design",
  "EGD",
  "Packaging Design",
  "Illustration",
  "Mockup",
  "Layout",
  "Client Deck",
  "Tech Pack Fashion",
];

const tools = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Adobe Premiere Pro",
  "Figma",
  "Lottie",
  "WordPress",
  "HTML / CSS / JavaScript",
  "Git / GitHub",
  "CapCut",
  "Procreate",
  "Elementor",
  "Klaviyo",
  "Canva",
];

const activities = [
  {
    year: "2025",
    title: "Thailand Design Week (BKKDW)",
    meta: "Institut Teknologi Nasional / Exhibitor with Dassein Design Bureau",
  },
  {
    year: "2025",
    title: "Singapore Design Week",
    meta: "Graphic Designer for JaeDals",
  },
  {
    year: "2025",
    title: "Ripple Magazine Exhibition",
    meta: "Exhibition Designer / Soundrenaline",
  },
  {
    year: "2024",
    title: "ADGI Design Week",
    meta: "Participant / Dassein Design Bureau",
  },
  {
    year: "2023",
    title: "BDB Kembali Bermutu Exhibition",
    meta: "Dassein Design Bureau / Mutuloka",
  },
  {
    year: "2023",
    title: "Pure Saturday - Tribute Album",
    meta: "Graphic Designer",
  },
  {
    year: "2022",
    title: "Titik Chaos: Resurrection",
    meta: "Head of Exhibition / Hallway Kosambi",
  },
  {
    year: "Now",
    title: "Publishing Jangan Zine",
    meta: "Creative Direction / Visual & Layout Design",
  },
];

const contactFacts = [
  "Born 26 Januari 2000",
  "Bandung, Jawa Barat",
  "Indonesia",
  "andrizexc@gmail.com",
  "+62 895 7081 80030",
  "www.andry-j.com",
];

export const metadata: Metadata = {
  title: "About / CV",
  description:
    "About and CV page for Andry Januaris T, a Bandung-based graphic designer, web designer, and illustrator.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f3f0e8] text-black">
        <section className="px-5 pb-16 pt-32 md:px-12 md:pb-24 md:pt-44">
          <div className="grid border-t border-black pt-3 font-mono text-[10px] uppercase md:grid-cols-12 md:text-xs">
            <p className="md:col-span-3">About / Curriculum-ish Vitae</p>
            <p className="mt-1 md:col-span-4 md:col-start-9 md:mt-0 md:text-right">
              Graphic Designer / Web Designer / Illustrator
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <h1 className="font-textan text-[5rem] uppercase leading-[0.7] sm:text-[7rem] md:text-[10rem] lg:text-[14rem]">
                About
                <br />
                Andry
              </h1>
            </div>

            <aside className="border-t border-black pt-3 md:col-span-4 md:mt-4">
              <p className="text-2xl font-black leading-tight md:text-4xl">
                Andry Januaris T, also known as ANJRITXXVI, is a Bandung-based freelance designer
                working across branding, illustration, web design, and visual communication.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-px bg-black font-mono text-[10px] uppercase">
                {contactFacts.map((item) => (
                  <span key={item} className="bg-[#f3f0e8] p-3">
                    {item}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="grid border-y border-black md:grid-cols-12">
          <div className="relative min-h-[26rem] overflow-hidden bg-black md:col-span-5 md:min-h-[42rem]">
            <Image
              src="/man.png"
              alt="A26 portrait style visual"
              fill
              sizes="(max-width: 767px) 100vw, 42vw"
              className="object-contain object-bottom invert"
            />
          </div>

          <div className="px-5 py-8 md:col-span-7 md:px-12 md:py-12">
            <div className="grid border-t border-black pt-3 font-mono text-[10px] uppercase md:grid-cols-7 md:text-xs">
              <span className="md:col-span-2">Profile text</span>
              <span className="mt-1 md:col-span-2 md:col-start-6 md:mt-0 md:text-right">Not a manifesto</span>
            </div>

            <div className="mt-12 max-w-3xl space-y-8 text-2xl font-black leading-tight md:text-4xl">
              <p>
                Before going independent, he worked at Dassein Design Bureau, collaborating on
                branding, illustration, and web-based projects for various clients and creative
                initiatives.
              </p>
              <p>
                His experimentation is shaped by curiosity toward culture, memory, and visual
                narratives. Andry builds identities and experiences for brands and creative
                collaborators, treating design as a living process of observing, interpreting, and
                reimagining the world around us.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-12 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <div className="border-t border-black pt-3 font-mono text-xs uppercase">
                CV / Selected movement
              </div>
              <p className="font-textan mt-10 text-7xl uppercase leading-[0.74] md:sticky md:top-36 md:text-9xl">
                Work
                <br />
                Index
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="border-t border-black">
                {cvRows.map((row) => (
                  <article
                    key={`${row.year}-${row.title}-${row.meta}`}
                    className="grid gap-4 border-b border-black py-6 md:grid-cols-[7rem_1fr_16rem] md:gap-6"
                  >
                    <p className="font-mono text-xs uppercase">[{row.year}]</p>
                    <div>
                      <h2 className="font-textan text-5xl uppercase leading-[0.82] md:text-7xl">
                        {row.title}
                      </h2>
                      <p className="mt-3 font-mono text-[10px] uppercase md:text-xs">{row.meta}</p>
                    </div>
                    <p className="max-w-sm text-sm font-bold leading-tight md:pt-2">{row.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid border-y border-black md:grid-cols-12">
          <div className="bg-[#d7ff38] px-5 py-12 md:col-span-6 md:px-12 md:py-16">
            <p className="border-t border-black pt-3 font-mono text-xs uppercase">Capabilities</p>
            <div className="mt-10 flex flex-wrap gap-2">
              {capabilities.map((item) => (
                <span
                  key={item}
                  className="border border-black px-3 py-2 font-mono text-[10px] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-black px-5 py-12 text-white md:col-span-6 md:px-12 md:py-16">
            <p className="border-t border-white pt-3 font-mono text-xs uppercase">Tools / Daily kit</p>
            <div className="mt-10 grid grid-cols-2 gap-px bg-white/30 md:grid-cols-4">
              {tools.map((tool) => (
                <span key={tool} className="bg-black p-4 font-mono text-[10px] uppercase">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-12 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <div className="border-t border-black pt-3 font-mono text-xs uppercase">
                Design activities
              </div>
              <p className="font-textan mt-10 text-7xl uppercase leading-[0.74] md:sticky md:top-36 md:text-9xl">
                Public
                <br />
                Notes
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="grid gap-px bg-black md:grid-cols-2">
                {activities.map((activity) => (
                  <article key={activity.title} className="bg-[#f3f0e8] p-5">
                    <p className="font-mono text-[10px] uppercase">[{activity.year}]</p>
                    <h2 className="font-textan mt-8 text-4xl uppercase leading-[0.82] md:text-5xl">
                      {activity.title}
                    </h2>
                    <p className="mt-4 text-sm font-bold leading-tight">{activity.meta}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-12 md:py-24">
          <div className="grid gap-8 border-t border-black pt-3 md:grid-cols-12">
            <p className="font-mono text-xs uppercase md:col-span-3">Currently</p>
            <p className="text-3xl font-black leading-tight md:col-span-7 md:text-6xl">
              Open for branding, web design, illustration, layout, social media, and experimental
              visual projects.
            </p>
            <Link
              href="/#contact"
              className="self-start border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-black hover:text-white md:col-span-2 md:justify-self-end"
            >
              Contact
            </Link>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
