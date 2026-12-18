"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";
import type { Translation } from "@/lib/translations";

function CountUpValue({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
  }, [isInView, value]);

  const formattedValue =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-US");

  const finalValue =
    decimals > 0 ? value.toFixed(decimals) : value.toLocaleString("en-US");

  return (
    <span ref={ref}>
      <span className="sr-only">
        {prefix}
        {finalValue}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {formattedValue}
        {suffix}
      </span>
    </span>
  );
}

export default function Technology() {
  const { t } = useLanguage();
  type PainPointMetric =
    Translation["opportunity"]["metrics"][number];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  return (
    <>
      <section
        id="technology"
        className="bg-[linear-gradient(180deg,#081626_0%,#0b1d34_100%)] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...fadeInUp}
            className="mb-10 rounded-[1.5rem] border border-sky-950/60 bg-[#10233b]/92 p-5 shadow-[0_35px_90px_rgba(3,12,30,0.42)] sm:mb-12 sm:rounded-[2rem] sm:p-8 md:p-10"
          >
            <div className="mb-6 sm:mb-8">
              <h3 className="text-2xl font-bold text-white sm:text-3xl md:text-5xl">
                {t.opportunity.title}
              </h3>
            </div>

            <p className="max-w-3xl text-base leading-7 text-white sm:text-lg sm:leading-8 md:text-xl md:leading-9">
              {t.opportunity.description}
            </p>

            <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3">
              {t.opportunity.metrics.map(
                (metric: PainPointMetric, index: number) => (
                  <motion.div
                    key={metric.label}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="rounded-[1.25rem] border border-sky-950/50 bg-[#09172b]/88 p-5 sm:rounded-[1.5rem] sm:p-6"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/70 sm:text-sm sm:tracking-[0.25em]">
                      {metric.detail}
                    </div>
                    <div className="mt-3 text-3xl font-black tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">
                      <CountUpValue
                        value={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                        decimals={metric.decimals}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-white sm:text-base sm:leading-7">
                      {metric.label}
                    </p>
                  </motion.div>
                )
              )}
            </div>

            {t.opportunity.statNote && (
              <p className="mt-4 text-sm leading-6 text-white sm:text-base">
                {t.opportunity.statNote}
              </p>
            )}

            <motion.div
              {...fadeInUp}
              className="mt-6 rounded-[1.25rem] border border-sky-950/50 bg-gradient-to-br from-[#10233b] to-[#09172b] p-5 sm:mt-8 sm:rounded-[1.75rem] sm:p-6"
            >
              <div className="text-lg font-bold leading-7 text-cyan-200/80 sm:text-xl sm:leading-9">
                {t.opportunity.noteTitle}
              </div>
              <p className="mt-3 text-base leading-7 text-white sm:mt-4 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                {t.opportunity.noteBody}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#f7fbff_0%,#ffffff_48%,#faf7f9_100%)] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...fadeInUp}
            className="mb-10 flex flex-col gap-6 sm:gap-8 md:mb-12 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <div className="w-full max-w-[10rem] sm:max-w-[11rem] md:max-w-[13rem] lg:max-w-[14rem]">
              <img
                src="/images/euvio-logo-biotech.png?v=2"
                alt="EuVio Biotech Logo"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="text-left md:flex-1 md:pl-2">
              <h2 className="mb-2 text-lg font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:mb-3 sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.24em]">
                {t.technology.title}
              </h2>
              <h3 className="text-2xl font-extrabold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
                {t.technology.subtitle}
              </h3>
            </div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            id="akkermansia"
            className="mb-10 rounded-[1.5rem] border border-sky-100 bg-white/90 p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:rounded-[2rem] sm:p-8 md:mb-12 md:p-10"
          >
            <div className="text-base font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:text-lg md:text-xl">
              {t.akkermansia.eyebrow}
            </div>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-black sm:text-3xl md:text-4xl">
              {t.akkermansia.title}
            </h3>
            <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
              {t.akkermansia.facts.map((fact) => (
                <div key={fact.title} className="border-t-2 border-brand/30 pt-4">
                  <h4 className="text-xl font-bold text-black sm:text-2xl">
                    {fact.title}
                  </h4>
                  <p className="mt-2 text-lg leading-8 text-black sm:text-xl sm:leading-9">
                    {fact.body}
                  </p>
                  {fact.href && (
                    <a
                      href={fact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-base text-brand hover:underline"
                    >
                      {fact.source}
                    </a>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-[#f1f6ff] p-5 text-lg font-medium leading-8 text-black sm:p-6 sm:text-xl sm:leading-9">
              {t.akkermansia.closing}
            </p>
          </motion.div>

        </div>
      </section>
    </>
  );
}
