"use client";

import { useState } from "react";
import Link from "next/link";
import { nav, studio } from "@/lib/content";
import { MenuIcon, CloseIcon } from "@/components/icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line/70 bg-brand-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="#top" className="font-display text-xl font-semibold tracking-tight text-brand-ink">
          {studio.shortName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href={studio.phoneHref} className="text-sm font-medium text-brand-ink-secondary hover:text-brand-ink">
            {studio.phone}
          </a>
          <a
            href="#visit"
            className="rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
          >
            진료 예약
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brand-ink md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-line/70 bg-brand-bg px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-brand-ink-secondary hover:bg-white hover:text-brand-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-3">
            <a href={studio.phoneHref} className="text-center text-sm font-medium text-brand-ink-secondary">
              전화 문의 {studio.phone}
            </a>
            <a
              href="#visit"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand-primary px-5 py-3 text-center text-sm font-semibold text-white"
            >
              진료 예약
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
