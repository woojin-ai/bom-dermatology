import Image from "next/image";
import { studio, trainers } from "@/lib/content";

export default function Trainers() {
  const [lead, ...rest] = trainers;

  return (
    <section id="trainers" className="bg-brand-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
          Doctors
        </p>
        <h2 className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
          {studio.shortName} 원장 소개
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-brand-accent-soft">
            <Image
              src={lead.image}
              alt={`${lead.name} 원장`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-display text-3xl text-brand-ink">{lead.name}</h3>
            <p className="mt-1 text-sm font-medium text-brand-primary">{lead.role}</p>
            <p className="mt-4 text-base leading-relaxed text-brand-ink-secondary">{lead.bio}</p>

            <div className="mt-10 space-y-6 border-t border-brand-line pt-8">
              {rest.map((trainer) => (
                <div key={trainer.name} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 flex-none overflow-hidden rounded-full bg-brand-accent-soft">
                    <Image
                      src={trainer.image}
                      alt={`${trainer.name} 원장`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg text-brand-ink">{trainer.name}</p>
                    <p className="text-xs font-medium text-brand-primary">{trainer.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
