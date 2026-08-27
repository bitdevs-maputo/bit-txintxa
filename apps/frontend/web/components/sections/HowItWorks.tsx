"use client";

import { useTranslations } from "next-intl";

const STEP_IDS = ["step1", "step2", "step3"] as const;

export default function HowItWorks() {
  const t = useTranslations("howItWorksSection");

  return (
    <section
      id="how-it-works"
      className="w-full py-24 px-6 md:px-10 scroll-mt-24"
    >
      <div className="w-full max-w-7xl mx-auto text-white">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-400 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEP_IDS.map((id, index) => (
            <div
              key={id}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10 text-orange-400 font-bold border border-orange-500/30">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold">{t(`${id}Title`)}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t(`${id}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
