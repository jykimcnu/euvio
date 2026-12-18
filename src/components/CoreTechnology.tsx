"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";

export default function CoreTechnology() {
  const { t } = useLanguage();
  const c = t.coreTechnology;

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  return (
    <section
      id="core-technology"
      className="bg-[#faf7f9] px-4 pb-16 sm:px-6 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeInUp} className="mb-8 md:mb-10">
          <h2 className="mb-2 text-lg font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:mb-3 sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.24em]">
            {c.eyebrow}
          </h2>
          <h3 className="max-w-6xl text-xl font-extrabold tracking-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
            {c.title}
          </h3>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-black sm:text-xl sm:leading-9">
            {c.description}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {c.items.map((item, index) => (
            <motion.div
              key={item.key}
              {...fadeInUp}
              className="row-span-4 grid grid-rows-subgrid gap-y-0 rounded-[1.5rem] border border-sky-100 bg-white p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:rounded-[2rem] sm:p-7"
            >
              <div className="text-sm font-bold tracking-[0.18em] text-brand sm:text-base">
                {String(index + 1).padStart(2, "0")} · {item.name}
              </div>
              <h4 className="mt-3 text-xl font-bold leading-tight text-black sm:text-2xl">
                {item.title}
              </h4>
              <p className="mt-3 text-base leading-7 text-black sm:text-lg sm:leading-8">
                {item.description}
              </p>
              <dl className="mt-5 space-y-3 self-end border-t border-sky-100 pt-4">
                <div>
                  <dt className="text-sm font-semibold text-black">{c.labels.meaning}</dt>
                  <dd className="mt-1 text-base font-semibold text-black sm:text-lg">
                    {item.meaning}
                  </dd>
                </div>
                {item.status && (
                  <div>
                    <dt className="text-sm font-semibold text-black">{c.labels.status}</dt>
                    <dd className="mt-1">
                      <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand sm:text-base">
                        {item.status}
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
