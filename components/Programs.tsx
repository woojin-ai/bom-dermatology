import Image from "next/image";
import { programs } from "@/lib/content";

export default function Programs() {
  return (
    <section id="programs" className="bg-brand-bg py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Treatments
          </p>
          <h2 className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">진료 분야</h2>
          <p className="mt-4 text-brand-ink-secondary">
            필요한 만큼만 권합니다. 순한 방법부터 단계적으로 접근합니다.
          </p>
        </div>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {programs.map((program, i) => (
            <article
              key={program.id}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={program.image}
                    alt={`${program.title} 진료 안내`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="font-display text-5xl text-brand-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-ink-secondary/70">
                  {program.englishTitle}
                </p>
                <h3 className="mt-1 font-display text-2xl text-brand-ink">{program.title}</h3>
                <p className="mt-4 leading-relaxed text-brand-ink-secondary">
                  {program.description}
                </p>
                <p className="mt-4 text-xs font-medium text-brand-primary">{program.schedule}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
