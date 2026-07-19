import { testimonials } from "@/lib/content";
import { StarIcon } from "@/components/icons";

export default function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section id="reviews" className="bg-brand-accent-soft/60 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
          Reviews
        </p>
        <h2 className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">환자분들의 후기</h2>

        <div className="mt-8 flex justify-center gap-1 text-brand-primary">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="h-5 w-5" />
          ))}
        </div>
        <blockquote className="mt-6 font-display text-2xl leading-relaxed text-brand-ink sm:text-3xl">
          &ldquo;{featured.quote}&rdquo;
        </blockquote>
        <p className="mt-4 text-sm text-brand-ink-secondary">
          {featured.name} · {featured.detail}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-brand-line pt-10 text-left sm:grid-cols-3">
          {rest.map((item) => (
            <div key={item.name} className="rounded-2xl bg-brand-surface p-6">
              <p className="text-sm leading-relaxed text-brand-ink-secondary">
                &ldquo;{item.quote}&rdquo;
              </p>
              <p className="mt-3 text-xs font-semibold text-brand-ink">
                {item.name}{" "}
                <span className="font-normal text-brand-ink-secondary">· {item.detail}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
