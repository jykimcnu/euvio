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

  const stepStyles: Record<string, string> = {
    done: "border-emerald-200 bg-emerald-50 text-emerald-800",
    inProgress: "border-brand bg-brand text-white",
    planned: "border-slate-200 bg-white text-black",
  };
  const statusLabels: Record<string, string> = t.pipeline.statusLabels;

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
          <h3 className="max-w-6xl text-xl font-extrabold tracking-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
            {t.pipeline.title}
          </h3>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-black sm:text-xl sm:leading-9 md:text-2xl">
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
              <div className="flex h-20 items-center sm:h-24">
                <img
                  src={track.logo}
                  alt={`${track.brand} Logo`}
                  style={{ height: "100%", width: "auto" }}
                  className="object-contain"
                />
              </div>
              <h4 className="mt-6 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                {track.name}
              </h4>
              <dl className="mt-5 space-y-4 text-white">
                {track.target && (
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/70 sm:text-base">
                      {labels.target}
                    </dt>
                    <dd className="mt-1 text-xl font-semibold sm:text-2xl">{track.target}</dd>
                  </div>
                )}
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

        <motion.div
          {...fadeInUp}
          className="mt-8 rounded-[1.5rem] border border-sky-100 bg-white p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] sm:rounded-[2rem] sm:p-8 md:mt-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h4 className="text-xl font-extrabold tracking-tight text-black sm:text-2xl md:text-3xl">
                {t.pipeline.roadmapTitle}
              </h4>
              <p className="mt-1 text-base font-semibold text-brand sm:text-lg">
                {t.pipeline.roadmapSubtitle}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 text-sm">
              {Object.keys(stepStyles).map((status) => (
                <li
                  key={status}
                  className={`rounded-full border px-3 py-1 font-semibold ${stepStyles[status]}`}
                >
                  {statusLabels[status]}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-6">
            {t.pipeline.roadmap.map((track) => (
              <div key={track.brand}>
                <div className="text-base font-bold text-black sm:text-lg">
                  {track.brand}
                  <span className="ml-2 font-medium text-black">{track.field}</span>
                </div>
                <ol className="mt-3 grid gap-2 lg:grid-cols-5">
                  {track.steps.map((step, index) => (
                    <li
                      key={step.name}
                      className={`rounded-2xl border px-4 py-3 ${stepStyles[step.status]}`}
                    >
                      <div className="text-xs font-semibold sm:text-sm">
                        {String(index + 1).padStart(2, "0")} · {statusLabels[step.status]}
                      </div>
                      <div className="mt-1 text-base font-bold leading-6 sm:text-lg">
                        {step.name}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </motion.div>

        {t.pipeline.note && (
          <p className="mt-6 text-base text-black sm:text-lg">{t.pipeline.note}</p>
        )}
      </div>
    </section>
  );
}
