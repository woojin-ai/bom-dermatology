import { heroStats } from "@/lib/content";

export default function StatBand() {
  return (
    <div className="border-y border-brand-line bg-brand-accent-soft py-8">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 sm:grid-cols-4 sm:px-8">
        {heroStats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <dt className="text-xs font-semibold uppercase tracking-wide text-brand-ink-secondary">
              {stat.label}
            </dt>
            <dd className="mt-1 font-display text-3xl text-brand-primary sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
