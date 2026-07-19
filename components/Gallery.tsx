import Image from "next/image";
import { galleryImages } from "@/lib/content";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-brand-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
          Space
        </p>
        <h2 className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
          진료 공간을 먼저 둘러보세요
        </h2>
      </div>

      <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {galleryImages.map((image) => (
          <div
            key={image.src}
            className="relative aspect-[3/4] w-64 flex-none snap-start overflow-hidden rounded-2xl sm:w-80"
          >
            <Image src={image.src} alt={image.alt} fill sizes="320px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
