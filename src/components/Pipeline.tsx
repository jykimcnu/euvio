"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/app/LanguageContext";

export default function Pipeline() {
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 },
  };

  const labels = t.pipeline.labels;

  return (
    <section
      id="pipeline"
      className="bg-[linear-gradient(180deg,#faf7f9_0%,#f7fbff_100%)] px-4 pb-16 sm:px-6 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeInUp} className="mb-8 md:mb-10">
          <h2 className="mb-2 text-lg font-bold uppercase tracking-[0.18em] text-[#2f63e6] sm:mb-3 sm:text-xl md:text-2xl lg:text-3xl lg:tracking-[0.24em]">
            {t.pipeline.eyebrow}
          </h2>
          <h3 className="max-w-6xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl">
            {t.pipeline.title}
          </h3>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9 md:text-2xl">
            {t.pipeline.description}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
          {t.pipeline.tracks.map((track) => (
            <motion.div
              key={track.brand}
              {...fadeInUp}
              className="rounded-[1.5rem] border border-[#dbe6fb] bg-[#13294a] p-6 text-white shadow-[0_20px_56px_rgba(41,66,112,0.18)] sm:rounded-[2rem] sm:p-8"
            >
              <div className="w-full max-w-[12rem] sm:max-w-[15rem]">
                <img
                  src={track.logo}
                  alt={`${track.brand} Logo`}
                  className="h-auto w-full rounded-[1rem] bg-white object-contain p-1.5"
                />
              </div>
              <h4 className="mt-6 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                {track.name}
              </h4>
              <dl className="mt-5 space-y-4 text-slate-100">
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/70 sm:text-base">
                    {labels.target}
                  </dt>
                  <dd className="mt-1 text-xl font-semibold sm:text-2xl">{track.target}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/70 sm:text-base">
                    {labels.path}
                  </dt>
                  <dd className="mt-1 text-lg leading-8 sm:text-xl">{track.path}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/70 sm:text-base">
                    {labels.stage}
                  </dt>
                  <dd className="mt-2">
                    <span className="inline-flex rounded-full border border-cyan-200/30 bg-[#09172b] px-5 py-2 text-base font-semibold text-cyan-100 sm:text-lg">
                      {track.stage}
                    </span>
                  </dd>
                </div>
              </dl>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-base text-slate-500 sm:text-lg">{t.pipeline.note}</p>
      </div>
    </section>
  );
}
