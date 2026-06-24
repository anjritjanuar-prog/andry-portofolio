import Image from "next/image";

const tickerText = "OPEN FOR SELECTED PROJECTS / BRANDING / DIGITAL / ILLUSTRATION / WEIRD GOOD IDEAS / ";

export default function ContactFooter() {
  return (
    <>
      <section id="contact" className="overflow-hidden bg-[#2945ff] text-white">
        <div className="relative h-10 overflow-hidden border-y border-black bg-[#d7ff38] text-black">
          <div className="contact-ticker absolute left-0 top-0 flex h-full items-center whitespace-nowrap font-mono text-xs font-bold uppercase">
            <span className="pr-6">{tickerText.repeat(3)}</span>
            <span className="pr-6" aria-hidden="true">
              {tickerText.repeat(3)}
            </span>
          </div>
        </div>

        <div className="px-5 py-20 md:px-12 md:py-28">
          <div className="flex items-center justify-between border-t border-white pt-3 font-mono text-xs uppercase">
            <p>Contact / New business</p>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 animate-pulse bg-[#d7ff38]" />
              <span>Available</span>
            </div>
          </div>

          <h2 className="font-textan mt-14 text-7xl uppercase leading-[0.7] md:text-[10rem] lg:text-[13rem]">
            Let&apos;s make
            <br />
            something
            <br />
            good.
          </h2>

          <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <p className="max-w-sm text-xl font-bold leading-tight md:text-2xl">
                Got a brief, a strange idea, or a file named FINAL_final_03? Send it over.
              </p>
              <p className="mt-6 font-mono text-xs uppercase text-white/70">
                Indonesia / GMT+7
                <br />
                Working worldwide
              </p>
            </div>

            <a
              href="mailto:anjritjanuar@gmail.com"
              className="group border-y border-white py-5 md:col-span-8"
            >
              <span className="mb-5 flex items-center justify-between font-mono text-xs uppercase">
                <span>Start a conversation</span>
                <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  NE
                </span>
              </span>
              <span className="block break-all text-2xl font-black transition-colors group-hover:text-[#d7ff38] md:text-5xl lg:text-6xl">
                anjritjanuar@gmail.com
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black px-5 pb-8 pt-10 text-white md:px-12 md:pb-10 md:pt-14">
        <div className="grid gap-12 border-t border-white/30 pt-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-start gap-4">
              <div className="relative h-20 w-20 shrink-0 md:h-24 md:w-24">
                <Image
                  src="/logo-a26.png"
                  alt="A26 Logo"
                  fill
                  sizes="(max-width: 767px) 80px, 96px"
                  className="object-contain invert"
                />
              </div>
              <p className="font-textan text-5xl uppercase leading-[0.8]">
                Andry
                <br />
                A26
              </p>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Multidisciplinary designer building identities, interfaces, illustrations, and
              interesting internet things.
            </p>
          </div>

          <nav aria-label="Social links" className="font-mono text-xs uppercase md:col-span-3 md:col-start-7">
            <p className="mb-4 text-white/40">Elsewhere</p>
            <a
              href="https://www.instagram.com/anjritxxvi/"
              target="_blank"
              rel="noreferrer"
              className="flex justify-between border-b border-white/30 py-3 transition-colors hover:text-[#d7ff38]"
            >
              <span>Instagram</span>
              <span>NE</span>
            </a>
            <a
              href="mailto:anjritjanuar@gmail.com"
              className="flex justify-between border-b border-white/30 py-3 transition-colors hover:text-[#d7ff38]"
            >
              <span>Email</span>
              <span>NE</span>
            </a>
          </nav>

          <div className="font-mono text-xs uppercase md:col-span-2 md:col-start-11">
            <p className="mb-4 text-white/40">Navigation</p>
            <a href="#top" className="flex justify-between border-b border-white/30 py-3 hover:text-[#d7ff38]">
              <span>Back to top</span>
              <span>UP</span>
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-white/30 pt-4 font-mono text-[10px] uppercase text-white/50 md:mt-28 md:flex-row md:justify-between">
          <p>Built between deadlines, playlists, and 47 open tabs.</p>
          <p>Andry Januar / 2026 / All good.</p>
        </div>
      </footer>
    </>
  );
}
