import Image from "next/image";

export default function AboutBlock() {
  return (
    <section id="about" className="overflow-hidden bg-[#ffe94a] px-5 py-20 text-black md:px-12 md:py-28">
      <div className="grid grid-cols-2 border-t border-black pt-3 font-mono text-xs uppercase md:grid-cols-12">
        <p className="md:col-span-3">About / A short origin story</p>
        <p className="text-right md:col-span-3 md:col-start-10">Andry Januar / A26</p>
      </div>

      <div className="mt-16 grid items-start gap-x-6 gap-y-14 md:grid-cols-12">
        <h2 className="font-textan col-span-2 text-6xl uppercase leading-[0.74] sm:text-7xl md:col-span-9 md:text-[9rem] md:leading-[0.7] lg:text-[11rem]">
          Part-time
          <br />
          designer.
          <br />
          Full-time
          <br />
          geek.
        </h2>

        <div className="col-span-2 border-t border-black pt-3 md:col-span-3 md:col-start-10">
          <p className="text-lg font-black leading-tight md:text-2xl">
            Multidisciplinary designer based in Indonesia, moving between identity, interfaces,
            illustration, and digital experiences.
          </p>
          <dl className="mt-10 space-y-3 font-mono text-[10px] uppercase md:text-xs">
            <div className="flex justify-between border-b border-black/30 pb-2">
              <dt>Mode</dt>
              <dd>Curious</dd>
            </div>
            <div className="flex justify-between border-b border-black/30 pb-2">
              <dt>Focus</dt>
              <dd>Multi-disciplinary</dd>
            </div>
            <div className="flex justify-between border-b border-black/30 pb-2">
              <dt>Fuel</dt>
              <dd>Pop culture</dd>
            </div>
          </dl>
        </div>

        <div className="col-span-2 md:col-span-4 md:mt-20">
          <p className="text-xl font-black leading-tight md:text-3xl">
            I&apos;m Andry. On the internet, you&apos;ll usually find me as anjritxxvi.
          </p>
          <div className="mt-12 max-w-sm space-y-5 text-base font-bold leading-snug">
            <p>
              I like design systems that feel useful without losing personality, and visuals that
              reward a second look.
            </p>
            <p>
              The other half of the practice is pure geek energy: games, movies, odd references,
              and experiments that probably started too late at night.
            </p>
          </div>
        </div>

        <figure className="relative col-span-2 md:col-span-6 md:col-start-5 md:-mt-10">
          <Image
            src="/man.png"
            alt="A playful A26 visual"
            width={2950}
            height={2978}
            sizes="(max-width: 767px) 100vw, 50vw"
            className="h-auto w-full mix-blend-multiply"
          />
          <figcaption className="flex justify-between border-t border-black pt-2 font-mono text-[10px] uppercase">
            <span>Fig. 26 / Presentation mode</span>
            <span>Very serious</span>
          </figcaption>
        </figure>

        <div className="col-span-2 md:col-span-2 md:col-start-11 md:self-end">
          <div className="relative aspect-[2/1] overflow-hidden bg-black">
            <Image
              src="/obiwan.gif"
              alt="Hello there"
              fill
              unoptimized
              sizes="(max-width: 767px) 100vw, 17vw"
              className="object-cover"
            />
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase">Hello there / Loop forever</p>
        </div>
      </div>
    </section>
  );
}
