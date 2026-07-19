import { studio, whyUs } from "@/lib/content";

export default function WhyUs() {
  return (
    <section id="principles" className="bg-brand-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Principles
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.15] text-brand-ink sm:text-4xl">
            {studio.shortName}의 진료 원칙
          </h2>
        </div>

        <ol className="divide-y divide-brand-line border-y border-brand-line">
          {whyUs.map((item, i) => (
            <li key={item.title} className="flex gap-6 py-6">
              <span className="font-display text-2xl text-brand-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg text-brand-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-ink-secondary">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
