import { studio } from "@/lib/content";
import { PinIcon, PhoneIcon, ClockIcon } from "@/components/icons";
import TrialForm from "@/components/TrialForm";

export default function ContactSection() {
  return (
    <section id="visit" className="bg-brand-dark py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Visit</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">오시는 길</h2>

          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <PinIcon className="mt-0.5 h-5 w-5 flex-none text-brand-primary" />
              <span className="text-white/80">{studio.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 flex-none text-brand-primary" />
              <a href={studio.phoneHref} className="text-white/80 hover:text-white">
                {studio.phone}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <ClockIcon className="mt-0.5 h-5 w-5 flex-none text-brand-primary" />
              <div className="text-white/80">
                {studio.hours.map((h) => (
                  <p key={h.label}>
                    {h.label} {h.value}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl">
            <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="스튜디오 위치 약도">
              <rect width="400" height="250" fill="#141210" />
              {Array.from({ length: 6 }).map((_, i) => (
                <line
                  key={`h${i}`}
                  x1="0"
                  y1={30 + i * 35}
                  x2="400"
                  y2={30 + i * 35}
                  stroke="#2a2622"
                  strokeWidth="2"
                />
              ))}
              {Array.from({ length: 7 }).map((_, i) => (
                <line
                  key={`v${i}`}
                  x1={30 + i * 55}
                  y1="0"
                  x2={30 + i * 55}
                  y2="250"
                  stroke="#2a2622"
                  strokeWidth="2"
                />
              ))}
              <circle cx="200" cy="125" r="16" fill="none" stroke="#e8836a" strokeWidth="2" opacity="0.5" />
              <circle cx="200" cy="125" r="9" fill="#e8836a" />
            </svg>
          </div>
        </div>

        <div>
          <TrialForm />
        </div>
      </div>
    </section>
  );
}
