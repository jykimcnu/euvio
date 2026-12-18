"use client";

import { useState } from "react";
import { useLanguage } from "@/app/LanguageContext";

type Status = "idle" | "sending" | "success" | "error";
export type InquiryType = "investment" | "research" | "business" | "general";

type Props = {
  inquiryType: InquiryType;
  onInquiryTypeChange: (type: InquiryType) => void;
  /** 좁은 여백과 작은 입력칸으로 표시합니다 (미리보기 화면에서 사용). */
  compact?: boolean;
};

export default function ContactForm({ inquiryType, onInquiryTypeChange, compact = false }: Props) {
  const { t } = useLanguage();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name: data.get("name"),
          email: data.get("email"),
          org: data.get("org"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const input = `mt-1 w-full border px-4 text-white placeholder-slate-500 focus:outline-none focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white ${
    compact ? "rounded-md border-white/50 bg-transparent py-2.5 text-base" : "rounded-xl border-white/40 bg-[#09172b] py-3"
  }`;
  const label = `block text-white ${compact ? "text-sm" : "text-base"}`;
  const requiredMark = (
    <span aria-hidden="true" className="ml-0.5">
      *
    </span>
  );

  const typeField = (
    <label className={`${label} ${compact ? "lg:hidden" : ""}`}>
      {f.inquiryType}
      <select
        name="inquiryType"
        value={inquiryType}
        onChange={(e) => onInquiryTypeChange(e.target.value as InquiryType)}
        className={`${input} [&>option]:text-black`}
      >
        {(Object.keys(f.inquiryTypes) as InquiryType[]).map((type) => (
          <option key={type} value={type}>
            {f.inquiryTypes[type]}
          </option>
        ))}
      </select>
    </label>
  );
  const nameField = (
    <label className={label}>
      {f.name}
      {requiredMark}
      <input name="name" required maxLength={100} autoComplete="name" className={input} />
    </label>
  );
  const emailField = (
    <label className={label}>
      {f.email}
      {requiredMark}
      <input
        name="email"
        type="email"
        required
        maxLength={200}
        autoComplete="email"
        className={input}
      />
    </label>
  );
  const orgField = (
    <label className={label}>
      {f.org}
      <input name="org" maxLength={200} autoComplete="organization" className={input} />
    </label>
  );

  return (
    <form
      id="contact-form"
      onSubmit={onSubmit}
      onInput={() => {
        if (status === "success" || status === "error") setStatus("idle");
      }}
      className={`w-full text-left ${
        compact
          ? "space-y-4"
          : "space-y-4 rounded-[1.4rem] border border-sky-950/50 bg-[#10233b]/78 p-6 sm:rounded-[1.6rem] sm:p-7"
      }`}
    >
      {compact ? (
        <>
          {typeField}
          <div className="grid gap-4 sm:grid-cols-2">
            {nameField}
            {emailField}
          </div>
          {orgField}
        </>
      ) : (
        <>
          <h4 className="text-xl font-bold sm:text-2xl">{f.title}</h4>
          {typeField}
          <div className="grid gap-4 sm:grid-cols-2">
            {nameField}
            {emailField}
          </div>
          {orgField}
        </>
      )}
      <label className={label}>
        {f.message}
        {requiredMark}
        <textarea name="message" required maxLength={5000} rows={compact ? 3 : 5} className={input} />
      </label>
      {/* Honeypot field, hidden from people */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <label className={`flex items-start gap-3 text-white ${compact ? "text-sm leading-6" : "text-base"}`}>
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 flex-shrink-0" />
        <span>{f.consent}</span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className={`px-8 py-3 font-bold transition disabled:opacity-60 ${
          compact ? "rounded-md bg-white text-black hover:opacity-80" : "rounded-full bg-brand text-white hover:bg-brand-hover"
        }`}
      >
        {status === "sending" ? f.sending : f.submit}
      </button>
      <p role={status === "error" ? "alert" : "status"} className="text-sm">
        {status === "success" && <span className="text-emerald-300">{f.success}</span>}
        {status === "error" && (
          <span className="text-rose-300">
            {f.error}{" "}
            <a className="underline" href={`mailto:${t.contact.email}`}>
              {t.contact.email}
            </a>
          </span>
        )}
      </p>
    </form>
  );
}
