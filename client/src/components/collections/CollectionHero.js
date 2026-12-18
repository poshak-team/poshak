import Image from "next/image";

function CollectionHero({ title, subtitle, heroImage, heroAlt }) {
  return (
    <section className="flex flex-col items-center justify-between gap-6 py-10 lg:flex-row">
      <div className="space-y-2 text-center lg:text-left">
        <p className="text-3xl font-playfair tracking-wide text-ink-black md:text-[2.5rem] lg:text-[3rem] xl:text-[4.25rem]">
          POSHAK
        </p>
        <h1 className="text-3xl font-playfair tracking-wide text-ink-black md:text-[2.5rem] lg:text-[3rem] xl:text-[4.25rem]">
          {title}
        </h1>
        <p className="text-xs text-ink-slate md:text-sm">{subtitle}</p>
      </div>

      <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full border border-[#e5dfd5] bg-[#e6dfd3] lg:h-110 lg:w-110 xl:h-140 xl:w-140">
        <Image
          src={heroImage}
          alt={heroAlt}
          fill
          sizes="(max-width: 768px) 224px, 256px"
          className="object-cover"
          preload
        />
      </div>
    </section>
  );
}
export default CollectionHero;
