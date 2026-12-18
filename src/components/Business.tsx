"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";

export default function Business() {
  const { t } = useLanguage();
  const b = t.business;

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  const rows = ["field", "direction", "partnership", "goal"] as const;

  return (
    <section
      id="business"
      className="bg-[#f7fbff] px-4 pb-16 sm:px-6 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeInUp} className="mb-8 md:mb-10">
          <h2 className="mb-2 text-lg font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:mb-3 sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.24em]">
            {b.eyebrow}
          </h2>
          <h3 className="max-w-6xl text-xl font-extrabold tracking-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
            {b.title}
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
          {b.units.map((unit) => (
            <motion.div
              key={unit.brand}
              {...fadeInUp}
              className="rounded-[1.5rem] border border-sky-100 bg-white p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:rounded-[2rem] sm:p-8"
            >
              <h4 className="text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
                {unit.brand}
              </h4>
              <dl className="mt-4 divide-y divide-sky-100">
                {rows.map((row) => (
                  <div key={row} className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-sm font-semibold text-black sm:text-base">
                      {b.rowLabels[row]}
                    </dt>
                    <dd className="text-base font-semibold leading-7 text-black sm:text-lg">
                      {unit[row]}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
