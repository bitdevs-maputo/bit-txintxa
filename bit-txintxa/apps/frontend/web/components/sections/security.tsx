"use client";

import { useTranslations } from "next-intl";
import { ShieldCheck, KeyRound, Network } from "lucide-react";

const POINT_IDS = ["point1", "point2", "point3"] as const;
const ICONS = [ShieldCheck, KeyRound, Network];

export default function Security() {
  const t = useTranslations("securitySection");

  return (
    <section
      id="security"
      className="w-full py-24 px-6 md:px-10 scroll-mt-24">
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
          {POINT_IDS.map((id, index) => {
            const Icon = ICONS[index];
            return (
              <div key={id} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-4">
                <Icon className="text-orange-400" size={28} strokeWidth={1.75} />
                <h3 className="text-xl font-semibold">{t(`${id}Title`)}</h3>
                <p className="text-neutral-400 leading-relaxed">
                  {t(`${id}Desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
