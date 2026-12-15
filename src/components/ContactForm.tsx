"use client";

import { useState } from "react";
import { useLanguage } from "@/app/LanguageContext";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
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

  const input =
    "mt-1 w-full rounded-xl border border-sky-950/60 bg-[#09172b] px-4 py-3 text-white placeholder-slate-500 focus:border-brand focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      className="w-full space-y-4 rounded-[1.4rem] border border-sky-950/50 bg-[#10233b]/78 p-6 text-left sm:rounded-[1.6rem] sm:p-7"
    >
      <h4 className="text-xl font-bold sm:text-2xl">{f.title}</h4>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-base text-slate-300">
          {f.name}
          <input name="name" required maxLength={100} className={input} />
        </label>
        <label className="block text-base text-slate-300">
          {f.email}
          <input name="email" type="email" required maxLength={200} className={input} />
        </label>
      </div>
      <label className="block text-base text-slate-300">
        {f.org}
        <input name="org" maxLength={200} className={input} />
      </label>
      <label className="block text-base text-slate-300">
        {f.message}
        <textarea name="message" required maxLength={5000} rows={5} className={input} />
      </label>
      {/* Honeypot field, hidden from people */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex items-start gap-3 text-base text-slate-300">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>{f.consent}</span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-brand px-8 py-3 font-bold text-white transition hover:bg-brand-hover disabled:opacity-60"
      >
        {status === "sending" ? f.sending : f.submit}
      </button>
      <p aria-live="polite" className="text-sm">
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
