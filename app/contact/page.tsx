import type { Metadata } from "next";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/header";

const channels = [
  {
    label: "Project inquiry",
    value: "anjritjanuar@gmail.com",
    href: "mailto:anjritjanuar@gmail.com?subject=Project%20Inquiry%20/%20A26",
    note: "Best for new briefs, collaborations, and design work.",
  },
  {
    label: "CV contact",
    value: "andrizexc@gmail.com",
    href: "mailto:andrizexc@gmail.com?subject=CV%20Contact%20/%20Andry%20Januaris%20T",
    note: "Contact listed in CV.",
  },
  {
    label: "Phone",
    value: "+62 895 7081 80030",
    href: "tel:+62895708180030",
    note: "Use for direct follow-up after the first context is clear.",
  },
  {
    label: "Instagram",
    value: "@anjritxxvi",
    href: "https://www.instagram.com/anjritxxvi/",
    note: "Casual updates, visual scraps, and internet traces.",
  },
];

const briefPrompts = [
  "What are we making?",
  "Who is it for?",
  "What should it feel like?",
  "What already exists?",
  "Timeline / deadline?",
  "Budget range?",
];

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Andry Januaris T for branding, web design, UI/UX, illustration, layout, and experimental visual projects.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#2945ff] text-white">
        <section className="px-5 pb-12 pt-32 md:px-12 md:pb-20 md:pt-44">
          <div className="grid border-t border-white pt-3 font-mono text-[10px] uppercase text-white/70 md:grid-cols-12 md:text-xs">
            <p className="md:col-span-3">Contact / Signal Room</p>
            <p className="mt-1 md:col-span-4 md:col-start-9 md:mt-0 md:text-right">
              Indonesia / GMT+7 / Working worldwide
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <h1 className="font-textan text-[4.8rem] uppercase leading-[0.72] text-[#d7ff38] sm:text-[7rem] md:text-[10rem] lg:text-[14rem]">
                Start
                <br />
                Here
              </h1>
            </div>

            <aside className="border-t border-white pt-3 md:col-span-4 md:mt-3">
              <p className="text-2xl font-black leading-tight md:text-4xl">
                Send the messy brief, the almost-idea, the folder full of references, or the thing
                you cannot quite explain yet.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-px bg-white/30 font-mono text-[10px] uppercase">
                {["Available", "Selected projects", "Remote friendly", "Replies in GMT+7"].map(
                  (item) => (
                    <span key={item} className="bg-[#2945ff] p-3">
                      {item}
                    </span>
                  ),
                )}
              </div>
            </aside>
          </div>
        </section>

        <section className="border-y border-white">
          {channels.map((channel, index) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
              className="group grid gap-5 border-b border-white px-5 py-6 transition-colors last:border-b-0 hover:bg-[#d7ff38] hover:text-black md:grid-cols-[4rem_12rem_1fr_16rem] md:px-12 md:py-8"
            >
              <span className="font-mono text-xs">0{index + 1}</span>
              <span className="font-mono text-[10px] uppercase md:text-xs">{channel.label}</span>
              <span className="break-all text-3xl font-black leading-tight md:text-6xl">
                {channel.value}
              </span>
              <span className="max-w-xs text-sm font-bold leading-tight text-white/70 group-hover:text-black/70">
                {channel.note}
              </span>
            </a>
          ))}
        </section>

        <section className="grid border-b border-white md:grid-cols-12">
          <div className="bg-black px-5 py-12 md:col-span-5 md:px-12 md:py-16">
            <p className="border-t border-white pt-3 font-mono text-xs uppercase text-white/70">
              Brief starter
            </p>
            <h2 className="font-textan mt-10 text-7xl uppercase leading-[0.74] text-[#ff4f1f] md:text-9xl">
              Send
              <br />
              These
            </h2>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-px bg-white/30 sm:grid-cols-2">
              {briefPrompts.map((prompt, index) => (
                <div key={prompt} className="min-h-36 bg-[#2945ff] p-5">
                  <p className="font-mono text-[10px] uppercase text-white/60">Prompt 0{index + 1}</p>
                  <p className="mt-10 text-2xl font-black leading-tight md:text-4xl">{prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 md:px-12 md:py-24">
          <div className="grid gap-8 border-t border-white pt-3 md:grid-cols-12">
            <p className="font-mono text-xs uppercase text-white/70 md:col-span-3">Fast lane</p>
            <p className="text-3xl font-black leading-tight md:col-span-7 md:text-6xl">
              For project inquiries, email is the cleanest path. Put the project type in the subject
              so the signal lands properly.
            </p>
            <Link
              href="mailto:anjritjanuar@gmail.com?subject=Project%20Inquiry%20/%20A26"
              className="self-start border border-white px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-white hover:text-[#2945ff] md:col-span-2 md:justify-self-end"
            >
              Email now
            </Link>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
