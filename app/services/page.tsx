import type { Metadata } from "next";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/header";

const services = [
  {
    number: "01",
    title: "Brand Identity",
    signal: "Make it recognizable",
    outputs: ["Logo system", "Visual language", "Guidelines", "Brand deck"],
    description:
      "Identity work for brands that need a clear face, a consistent system, and enough personality to avoid looking factory-default.",
  },
  {
    number: "02",
    title: "Web / UI Design",
    signal: "Make it usable",
    outputs: ["Website direction", "UI screens", "Responsive layout", "Design handoff"],
    description:
      "Interface and website design that balances structure, clarity, and a visual point of view.",
  },
  {
    number: "03",
    title: "Illustration",
    signal: "Make it memorable",
    outputs: ["Custom graphics", "Icons", "Editorial visuals", "Character assets"],
    description:
      "Image-making for campaigns, brands, merch, layouts, and moments that need a sharper visual hook.",
  },
  {
    number: "04",
    title: "Campaign / Social",
    signal: "Make it move",
    outputs: ["Art direction", "Social templates", "Key visuals", "Launch assets"],
    description:
      "Visual systems for launches, content, and cultural moments, built to travel across formats without losing energy.",
  },
];

const process = [
  ["Receive", "Brief, references, constraints, current chaos."],
  ["Decode", "Find the visual logic, audience, and weird useful angle."],
  ["Build", "Design options, systems, layouts, and revisions."],
  ["Release", "Final files, handoff, notes, and next-step support."],
];

const formats = [
  "Brand systems",
  "Websites",
  "UI/UX",
  "Packaging",
  "Editorial layout",
  "Merch graphics",
  "Social media",
  "Exhibition graphics",
  "Client decks",
  "Motion direction",
  "Illustration",
  "Experimental visuals",
];

export const metadata: Metadata = {
  title: "Services",
  description:
    "Design services by Andry Januaris T: brand identity, web and UI design, illustration, campaign visuals, and experimental visual systems.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#111] text-white">
        <section className="px-5 pb-12 pt-32 md:px-12 md:pb-20 md:pt-44">
          <div className="grid border-t border-white pt-3 font-mono text-[10px] uppercase text-white/70 md:grid-cols-12 md:text-xs">
            <p className="md:col-span-3">Services / Menu Board</p>
            <p className="mt-1 md:col-span-4 md:col-start-9 md:mt-0 md:text-right">
              Brand / Web / Illustration / Experiments
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-6">
            <div className="min-w-0 md:col-span-8">
              <h1 className="font-textan text-[4rem] uppercase leading-[0.74] text-[#d7ff38] sm:text-[6rem] sm:leading-[0.72] md:text-[10rem] lg:text-[14rem]">
                Design
                <br />
                Services
              </h1>
            </div>

            <aside className="min-w-0 border-t border-white pt-3 md:col-span-4 md:mt-3">
              <p className="text-xl font-black leading-tight sm:text-2xl md:text-4xl">
                A compact design practice for identity, websites, illustration, and visual systems
                with enough control to ship and enough chaos to feel alive.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-px bg-white/30 font-mono text-[10px] uppercase">
                {["Selected projects", "Remote friendly", "GMT+7", "Files included"].map((item) => (
                  <span key={item} className="bg-[#111] p-3">
                    {item}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="border-y border-white">
          {services.map((service) => (
            <article
              key={service.number}
              className="group grid min-w-0 gap-6 border-b border-white px-5 py-7 transition-colors last:border-b-0 hover:bg-[#d7ff38] hover:text-black md:grid-cols-[5rem_1fr_16rem_22rem] md:px-12 md:py-9"
            >
              <p className="font-mono text-xs">[{service.number}]</p>
              <div className="min-w-0">
                <h2 className="font-textan text-4xl uppercase leading-[0.84] sm:text-5xl md:text-8xl md:leading-[0.78]">
                  {service.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg font-black leading-tight md:text-2xl">
                  {service.description}
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase md:text-xs">{service.signal}</p>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {service.outputs.map((output) => (
                  <span
                    key={output}
                    className="border border-current px-3 py-2 font-mono text-[10px] uppercase"
                  >
                    {output}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="grid border-b border-white md:grid-cols-12">
          <div className="bg-[#ff4f1f] px-5 py-12 text-black md:col-span-5 md:px-12 md:py-16">
            <p className="border-t border-black pt-3 font-mono text-xs uppercase">Process</p>
            <h2 className="font-textan mt-10 text-7xl uppercase leading-[0.74] md:text-9xl">
              How It
              <br />
              Moves
            </h2>
          </div>

          <div className="md:col-span-7">
            {process.map(([title, body], index) => (
              <div
                key={title}
                className="grid gap-4 border-b border-white px-5 py-6 last:border-b-0 md:grid-cols-[4rem_1fr] md:px-12"
              >
                <p className="font-mono text-xs">0{index + 1}</p>
                <div>
                  <h3 className="font-textan text-5xl uppercase leading-[0.82]">{title}</h3>
                  <p className="mt-2 max-w-xl text-lg font-bold leading-tight text-white/70">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-14 md:px-12 md:py-20">
          <div className="border-t border-white pt-3 font-mono text-xs uppercase text-white/70">
            Format compatibility
          </div>
          <div className="mt-10 grid gap-px bg-white/30 sm:grid-cols-2 md:grid-cols-4">
            {formats.map((format) => (
              <div
                key={format}
                className="min-h-28 bg-[#111] p-4 font-mono text-[10px] uppercase transition-colors hover:bg-white hover:text-black"
              >
                {format}
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 md:px-12 md:pb-28">
          <div className="grid gap-8 border-t border-white pt-3 md:grid-cols-12">
            <p className="font-mono text-xs uppercase text-white/70 md:col-span-3">Start signal</p>
            <p className="text-3xl font-black leading-tight md:col-span-7 md:text-6xl">
              Send the brief, the messy folder, or the half-formed idea. We can turn it into a
              system.
            </p>
            <Link
              href="/#contact"
              className="self-start border border-white px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-white hover:text-black md:col-span-2 md:justify-self-end"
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
