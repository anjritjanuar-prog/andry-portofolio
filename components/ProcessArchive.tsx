import Image from "next/image";

const archiveItems = [
  {
    image: "/146321fd-8ab8-4ae6-b46b-06018d198965.png",
    label: "Character system / JOSAL",
    code: "IMG.001",
    className: "md:col-span-4",
    frameClassName: "aspect-square",
    sizes: "(max-width: 767px) 50vw, 34vw",
  },
  {
    image: "/0e8ed934-f4f2-44f9-a04b-25105d760002.png",
    label: "Line study / Personal",
    code: "IMG.002",
    className: "mt-16 md:col-span-3 md:mt-36",
    frameClassName: "aspect-[2/3]",
    sizes: "(max-width: 767px) 50vw, 25vw",
  },
  {
    image: "/5c7e5ee5-c377-4e42-81aa-91b8aaef180e.png",
    label: "Interface options / JOSAL",
    code: "IMG.003",
    className: "col-span-2 md:col-span-5 md:mt-10",
    frameClassName: "aspect-[3/2]",
    sizes: "(max-width: 767px) 100vw, 42vw",
  },
  {
    image: "/89536754-df88-4d0a-b1b5-1cec47061f53.png",
    label: "Apparel direction / Wallagri",
    code: "IMG.004",
    className: "col-span-2 md:col-span-5 md:mt-10",
    frameClassName: "aspect-[5/4]",
    sizes: "(max-width: 767px) 100vw, 42vw",
  },
  {
    image: "/83ac7b85-9af0-44ce-bd68-20813877558f.png",
    label: "Line study 02 / Personal",
    code: "IMG.005",
    className: "md:col-span-3 md:col-start-7 md:-mt-20",
    frameClassName: "aspect-[2/3]",
    sizes: "(max-width: 767px) 50vw, 25vw",
  },
  {
    image: "/16b46137-d5f6-4bab-b462-fa868a8c58b6.png",
    label: "Apparel alternative / Wallagri",
    code: "IMG.006",
    className: "mt-14 md:col-span-3 md:mt-24",
    frameClassName: "aspect-[5/4]",
    sizes: "(max-width: 767px) 50vw, 25vw",
  },
];

export default function ProcessArchive() {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 text-black md:px-12 md:py-28">
      <div className="grid grid-cols-2 border-t border-black pt-3 font-mono text-xs uppercase md:grid-cols-12">
        <p className="md:col-span-3">Process archive</p>
        <p className="text-right md:col-span-3 md:col-start-10">Loose files / Selected</p>
        <h2 className="font-textan col-span-2 mt-14 text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.7] md:col-span-12">
          Behind
          <br />
          The Pixels
        </h2>
      </div>

      <div className="mt-20 grid grid-cols-2 items-start gap-x-3 gap-y-16 md:grid-cols-12 md:gap-x-6 md:gap-y-28">
        {archiveItems.map((item) => (
          <figure key={item.code} className={`group ${item.className}`}>
            <div className={`relative overflow-hidden bg-[#ededed] ${item.frameClassName}`}>
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes={item.sizes}
                className="object-cover transition duration-500 group-hover:scale-[1.025] group-hover:contrast-125"
              />
              <span className="absolute right-2 top-2 bg-black px-1.5 py-1 font-mono text-[9px] text-white">
                {item.code}
              </span>
            </div>
            <figcaption className="mt-2 flex justify-between gap-3 border-t border-black pt-2 font-mono text-[9px] uppercase md:text-[10px]">
              <span>{item.label}</span>
              <span>Raw</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="font-textan mt-24 max-w-5xl text-5xl uppercase leading-[0.82] md:mt-36 md:text-8xl">
        The final thing is only half the story.
      </p>
    </section>
  );
}
