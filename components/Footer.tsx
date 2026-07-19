import { nav, studio } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-12 text-white/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-white">{studio.shortName}</p>
            <p className="mt-2 max-w-xs text-sm">
              {studio.nameKo} · {studio.neighborhood}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {["Instagram", "Blog"].map((label) => (
              <a
                key={label}
                href="#"
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium hover:border-white/50 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            {studio.address} · {studio.phone}
          </p>
          <p>
            &copy; {studio.founded}–2026 {studio.shortName} STUDIO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
