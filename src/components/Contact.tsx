"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";
import { useLanguage } from "@/app/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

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
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight sm:mb-4 sm:text-3xl md:text-4xl">
            {t.contact.title}
          </h2>

          <div className="mx-auto h-1 w-16 rounded-full bg-brand sm:w-20" />

          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-7 text-slate-200 sm:mt-6 sm:text-lg sm:leading-relaxed">
            <span className="block">{t.contact.desc_line1}</span>
            <span className="block">{t.contact.desc_line2}</span>
          </p>
        </motion.div>

        <motion.div
          {...fadeInUp}
          className="mx-auto grid max-w-6xl gap-6 text-left lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <div className="space-y-6">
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
              <p className="text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                {t.contact.headquarters}
              </p>
            </div>
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}