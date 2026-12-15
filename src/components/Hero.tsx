"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/LanguageContext";

export default function Hero() {
  const { t, lang } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  const isKorean = lang === "ko";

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
          className="mx-auto max-w-6xl text-center text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[5.75rem]"
        >
          {t.hero.lines.map((line, i) => (
            <span key={i} className="block text-slate-100">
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
          className="mx-auto mt-6 max-w-4xl text-center text-lg leading-8 text-slate-200 sm:mt-8 sm:text-xl sm:leading-9 md:text-2xl md:leading-10"
        >
          {t.hero.description}
        </motion.p>

        <motion.div {...fadeInUp} className="mt-8 flex justify-center sm:mt-10 md:mt-12">
          <a
            href="#vision"
            aria-label={isKorean ? "더 알아보기" : "Discover More"}
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_16px_40px_rgba(47,107,255,0.24)] transition hover:bg-brand-hover sm:h-16 sm:w-16"
          >
            <ArrowDown className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
