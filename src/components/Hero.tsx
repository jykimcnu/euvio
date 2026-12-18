"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };


  return (
    <section
      id="hero"
      className="w-full bg-[radial-gradient(circle_at_top,#12345c_0%,#0b1d37_42%,#081321_100%)] px-4 pb-16 pt-16 text-white sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center sm:min-h-[65vh] lg:min-h-[70vh]">
        <motion.p
          {...fadeInUp}
          className="mx-auto mb-6 text-center text-base font-semibold uppercase tracking-[0.18em] text-cyan-200/80 sm:mb-8 sm:text-lg md:text-xl lg:text-2xl lg:tracking-[0.24em]"
        >
          <span className="normal-case italic tracking-normal">Akkermansia muciniphila</span>
          <span className="mx-2 text-cyan-200/40">·</span>
          Precision Neurobiome
        </motion.p>

        <motion.h1
          {...fadeInUp}
          aria-label={t.hero.lines.map((line) => line.map((p) => p.text).join("")).join(" ")}
          className="mx-auto max-w-6xl text-center text-2xl font-semibold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl lg:text-6xl"
        >
          {t.hero.lines.map((line, i) => (
            <span key={i} className="block text-white">
              {line.map((part, j) =>
                part.hl ? (
                  <span
                    key={j}
                    className="bg-gradient-to-r from-blue-400 to-brand bg-clip-text text-transparent"
                  >
                    {part.text}
                  </span>
                ) : (
                  <span key={j}>{part.text}</span>
                )
              )}
            </span>
          ))}
        </motion.h1>

        <motion.p
          {...fadeInUp}
          className="mx-auto mt-6 max-w-4xl text-center text-lg leading-8 text-white sm:mt-8 sm:text-xl sm:leading-9 md:text-2xl md:leading-10"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          {...fadeInUp}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4 md:mt-12"
        >
          <a
            href="#core-technology"
            className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 text-base font-bold text-white shadow-[0_16px_40px_rgba(47,107,255,0.24)] transition hover:bg-brand-hover sm:text-lg"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 text-base font-bold text-white transition hover:bg-white/10 sm:text-lg"
          >
            {t.hero.ctaSecondary}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
