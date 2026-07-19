"use client";

import { useState, type FormEvent } from "react";
import { interestOptions } from "@/lib/content";

export default function TrialForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();

    if (!name || !phone) {
      setError("이름과 연락처를 입력해 주세요.");
      return;
    }

    setError("");
    // 실제 서비스 연동 시 이 지점에서 백엔드 · 알림톡 API로 전송하도록 교체하세요.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand-accent/30 bg-white/5 p-8 text-center">
        <p className="font-display text-lg font-semibold text-white">신청이 접수되었어요!</p>
        <p className="mt-2 text-sm text-white/70">
          담당자가 영업일 기준 24시간 이내에 남겨주신 연락처로 연락드릴게요.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-7"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-white/70">이름</span>
          <input
            name="name"
            type="text"
            required
            className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white outline-none placeholder:text-white/30 focus:border-brand-primary"
            placeholder="홍길동"
          />
        </label>
        <label className="block text-sm">
          <span className="text-white/70">연락처</span>
          <input
            name="phone"
            type="tel"
            required
            className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white outline-none placeholder:text-white/30 focus:border-brand-primary"
            placeholder="010-0000-0000"
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="text-white/70">희망 진료</span>
        <select
          name="interest"
          defaultValue={interestOptions[0]}
          className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white outline-none focus:border-brand-primary"
        >
          {interestOptions.map((option) => (
            <option key={option} value={option} className="bg-brand-dark">
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="text-white/70">남기고 싶은 말 (선택)</span>
        <textarea
          name="message"
          rows={3}
          className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white outline-none placeholder:text-white/30 focus:border-brand-primary"
          placeholder="궁금한 점을 자유롭게 남겨주세요"
        />
      </label>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        className="w-full rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
      >
        진료 예약하기
      </button>
    </form>
  );
}
