import { skinProcessSteps } from "@/lib/content";

export default function SkinProcess() {
  return (
    <section id="process" className="bg-brand-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Process
          </p>
          <h2 className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
            진료는 이런 순서로 진행됩니다
          </h2>
        </div>

        <ol className="mt-14 max-w-2xl">
          {skinProcessSteps.map((item, i) => (
            <li key={item.step} className="flex gap-6 pb-12 last:pb-0">
              <div className="flex flex-none flex-col items-center">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-brand-primary font-display text-lg text-white">
                  {item.step}
                </span>
                {i < skinProcessSteps.length - 1 && (
                  <span className="mt-2 w-px flex-1 bg-brand-line" aria-hidden="true" />
                )}
              </div>
              <div className="pb-2 pt-3">
                <h3 className="font-display text-lg text-brand-ink sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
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
