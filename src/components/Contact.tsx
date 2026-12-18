"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import ContactForm, { InquiryType } from "./ContactForm";
import { useLanguage } from "@/app/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [inquiryType, setInquiryType] = useState<InquiryType>("general");

  function chooseInquiry(type: InquiryType) {
    setInquiryType(type);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  return (
    <section
      id="contact"
      className="border-t border-brand/20 bg-[linear-gradient(180deg,#09111e_0%,#0b1627_100%)] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl text-center">
        <motion.div {...fadeInUp} className="mb-10 sm:mb-12 md:mb-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-brand sm:text-base">
            {t.partnership.eyebrow}
          </p>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight sm:mb-4 sm:text-3xl md:text-4xl">
            {t.partnership.title}
          </h2>

          <div className="mx-auto h-1 w-16 rounded-full bg-brand sm:w-20" />

          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-7 text-white sm:mt-6 sm:text-lg sm:leading-relaxed">
            <span className="block">{t.contact.desc_line1}</span>
            <span className="block">{t.contact.desc_line2}</span>
          </p>
        </motion.div>

        <motion.div {...fadeInUp} className="mx-auto mb-6 max-w-6xl text-left">
          <div className="grid gap-6 md:grid-cols-3">
            {t.partnership.tracks.map((track) => (
              <div
                key={track.key}
                className="flex flex-col rounded-[1.4rem] border border-sky-950/50 bg-[#10233b]/78 p-6 sm:rounded-[1.6rem] sm:p-7"
              >
                <div className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200/70">
                  {track.name}
                </div>
                <h4 className="mt-2 text-lg font-bold sm:text-xl">{track.title}</h4>
                <ul className="mt-3 flex-1 space-y-1 text-base text-white">
                  {track.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => chooseInquiry(track.key as InquiryType)}
                  aria-pressed={inquiryType === track.key}
                  className={`mt-5 w-fit rounded-full border px-6 py-2.5 font-bold transition ${
                    inquiryType === track.key
                      ? "border-brand bg-brand text-white"
                      : "border-brand/60 text-white hover:bg-brand"
                  }`}
                >
                  {track.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-white">{t.partnership.hint}</p>
        </motion.div>

        <motion.div
          {...fadeInUp}
          className="mx-auto grid max-w-6xl gap-6 text-left lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <div className="order-2 space-y-6 lg:order-1">
            <div className="rounded-[1.4rem] border border-sky-950/50 bg-[#10233b]/78 p-6 sm:rounded-[1.6rem] sm:p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Mail size={22} />
              </div>
              <h4 className="mb-2 text-lg font-bold sm:text-xl">{t.contact.emailLabel}</h4>
              <a
                href={`mailto:${t.contact.email}`}
                className="break-all text-base font-medium text-brand sm:text-lg"
              >
                {t.contact.email}
              </a>
            </div>
            <div className="rounded-[1.4rem] border border-sky-950/50 bg-[#10233b]/78 p-6 sm:rounded-[1.6rem] sm:p-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <MapPin size={22} />
              </div>
              <h4 className="mb-2 text-lg font-bold sm:text-xl">{t.contact.addressLabel}</h4>
              <p className="text-base leading-7 text-white sm:text-lg sm:leading-8">
                {t.contact.headquarters}
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <ContactForm inquiryType={inquiryType} onInquiryTypeChange={setInquiryType} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}