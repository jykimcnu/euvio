"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";

export default function Vision() {
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  return (
    <section
      id="vision"
      className="w-full bg-[linear-gradient(180deg,#f7fbff_0%,#ffffff_100%)] px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeInUp} className="space-y-5 text-center sm:space-y-6">
          <div className="text-lg font-semibold uppercase tracking-[0.22em] text-brand sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.32em]">
            {t.vision.title}
          </div>

          <h2 className="mx-auto max-w-4xl text-2xl font-semibold leading-[1.08] tracking-tight text-black sm:text-3xl md:text-4xl lg:text-6xl">
            {t.vision.subtitle.split(", ").map((line: string, index: number) => (
              <span key={index} className="block">
                {line}
                {index === 0 ? "," : ""}
              </span>
            ))}
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-2 lg:gap-8">
          {t.vision.units.map((unit) => (
            <motion.div
              key={unit.brand}
              {...fadeInUp}
              className="flex flex-col items-center gap-5 rounded-2xl border border-sky-100 bg-white/90 p-6 text-center shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:flex-row sm:gap-6 sm:rounded-3xl sm:p-7 sm:text-left"
            >
              <img
                src={unit.logo}
                alt={`${unit.brand} Logo`}
                className="w-44 flex-shrink-0 object-contain sm:w-48"
              />
              <p className="text-base leading-7 text-black sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                {unit.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}