const practices = [
  {
    number: "01",
    title: "Brand Identity",
    details: "Strategy / Visual systems / Guidelines",
    note: "Identity that can live, move, and grow.",
  },
  {
    number: "02",
    title: "Digital Experience",
    details: "UI/UX / Websites / Interactive",
    note: "Useful interfaces with a point of view.",
  },
  {
    number: "03",
    title: "Image Making",
    details: "Illustration / Icons / Art direction",
    note: "Images built to carry a whole world.",
  },
  {
    number: "04",
    title: "Experiments",
    details: "Games / Motion / Weird internet things",
    note: "A playground for ideas without a category.",
  },
];

export default function DesignPractice() {
  return (
    <section id="services" className="bg-[#111] px-5 py-20 text-white md:px-12 md:py-28">
      <div className="grid gap-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <div className="flex items-center justify-between border-t border-white/40 pt-3 font-mono text-xs uppercase">
            <span>Design practice</span>
            <span className="h-2.5 w-2.5 bg-[#c8ff00]" />
          </div>

          <h2 className="font-textan mt-14 text-7xl uppercase leading-[0.72] md:sticky md:top-28 md:text-8xl lg:text-9xl">
            What
            <br />
            I Do
          </h2>
        </div>

        <div className="md:col-span-8 md:col-start-5">
          <p className="mb-16 max-w-xl text-xl font-bold leading-tight md:ml-auto md:text-3xl">
            One practice, multiple outputs. Built for brands that need a clear voice and an
            interesting visual world.
          </p>

          <div className="border-t border-white">
            {practices.map((practice) => (
              <article
                key={practice.number}
                className="group grid min-h-44 grid-cols-[3rem_1fr] gap-2 border-b border-white px-0 py-5 transition-colors duration-300 hover:bg-[#c8ff00] hover:px-4 hover:text-black md:grid-cols-[4rem_1fr_14rem] md:items-start"
              >
                <span className="font-mono text-xs">[{practice.number}]</span>

                <div>
                  <h3 className="font-textan text-5xl uppercase leading-[0.82] md:text-7xl">
                    {practice.title}
                  </h3>
                  <p className="mt-4 font-mono text-[10px] uppercase md:text-xs">
                    {practice.details}
                  </p>
                </div>

                <div className="col-start-2 flex h-full flex-col justify-between md:col-start-auto">
                  <p className="max-w-48 text-sm leading-tight opacity-60 transition-opacity group-hover:opacity-100">
                    {practice.note}
                  </p>
                  <span className="font-textan mt-8 text-4xl leading-none transition-transform duration-300 group-hover:translate-x-2 md:self-end">
                    +
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex justify-between font-mono text-[10px] uppercase text-white/50">
            <span>Based in Indonesia</span>
            <span>Available worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
