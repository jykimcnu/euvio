"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";
import { patents } from "@/lib/patents";
import { publications } from "@/lib/publications";

export default function ResearchIP() {
  const { t, lang } = useLanguage();
  const r = t.research;
  const ip = t.intellectualProperty;

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  const card =
    "rounded-[1.5rem] border border-sky-100 bg-white p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:rounded-[2rem] sm:p-8";
  const cardTitle = "text-lg font-bold uppercase tracking-[0.14em] text-brand sm:text-xl";

  return (
    <section
      id="research"
      className="bg-[#faf7f9] px-4 pb-16 sm:px-6 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeInUp} className="mb-8 md:mb-10">
          <h2 className="mb-2 text-lg font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:mb-3 sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.24em]">
            {r.eyebrow}
          </h2>
          <h3 className="max-w-6xl text-xl font-extrabold tracking-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
            {r.title}
          </h3>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-8">
          <motion.div {...fadeInUp} className={card}>
            <h4 className={cardTitle}>{r.highlightsTitle}</h4>
            <ul className="mt-5 space-y-4">
              {r.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-black">
                  <span
                    className="mt-2.5 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-7 sm:text-lg sm:leading-8">{highlight}</span>
                </li>
              ))}
            </ul>
            {r.note && <p className="mt-6 text-sm text-black sm:text-base">{r.note}</p>}
          </motion.div>

          <motion.div {...fadeInUp} className={card}>
            <h4 className={cardTitle}>{r.publicationsTitle}</h4>
            <ul className="mt-3 divide-y divide-sky-100">
              {publications.map((pub) => (
                <li key={pub.id} className="py-4">
                  <div className="flex flex-wrap items-center gap-2 text-base font-semibold text-brand sm:text-lg">
                    <span>
                      {pub.journal} ({pub.year})
                    </span>
                    {pub.status[lang] && (
                      <span className="rounded-full bg-brand/10 px-3 py-1 text-sm">
                        {pub.status[lang]}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-base font-semibold leading-7 text-black sm:text-lg sm:leading-8">
                    {pub.summary[lang]}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-black sm:text-base sm:leading-7">
                    {pub.title}
                  </p>
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm text-brand hover:underline sm:text-base"
                    >
                      {r.doiLabel}: doi:{pub.doi}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div {...fadeInUp} className={`${card} mt-6 xl:mt-8`}>
          <h4 className={cardTitle}>{ip.title}</h4>
          <ul className="mt-3 divide-y divide-sky-100">
            {patents.map((patent) => (
              <li
                key={patent.id}
                className="grid gap-2 py-4 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
              >
                <span className="text-sm font-semibold text-black sm:text-base">
                  {patent.category[lang]}
                </span>
                <span className="text-base font-semibold leading-7 text-black sm:text-lg">
                  {patent.technology[lang]}
                  {patent.number && (
                    <span className="ml-2 font-normal text-black">
                      ({patent.number}
                      {patent.year ? `, ${patent.year}` : ""})
                    </span>
                  )}
                </span>
                <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand sm:text-base">
                  {ip.statusLabels[patent.status]}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
