import { studio } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-brand-dark text-center"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.png"
        aria-hidden="true"
      >
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-2xl px-5 py-24 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
          {studio.neighborhood} 피부과
        </p>
        <h1 className="mt-6 font-display text-4xl leading-[1.3] text-white sm:text-5xl md:text-6xl">
          피부는 정직합니다,
          <br />
          치료도 정직하게
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
          {studio.nameKo}는 원장이 직접, 필요한 만큼만 진료합니다.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#visit"
            className="rounded-full bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-brand-primary-hover"
          >
            진료 예약하기
          </a>
          <a
            href={studio.phoneHref}
            className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            전화 문의 {studio.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
