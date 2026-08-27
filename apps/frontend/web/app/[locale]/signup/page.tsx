"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { generateSecretKey, getPublicKey } from "nostr-tools/pure";
import { nip19 } from "nostr-tools";
import { Link, useRouter } from "@/i18n/navigation";
import { ArrowLeft, Copy, Check } from "lucide-react";

type GeneratedKeys = {
  nsec: string;
  npub: string;
};

function CopyableField({ label, value }: { label: string; value: string }) {
  const t = useTranslations("auth");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div>
      <label className="block text-sm text-neutral-400 mb-2">{label}</label>
      <div className="flex items-center gap-2">
        <code className="flex-1 truncate rounded-md border border-white/10 bg-white/5 px-3 py-2.5 text-xs text-neutral-200">
          {value}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 flex items-center gap-1 rounded-md border border-white/10 px-3 py-2.5 text-xs text-neutral-300 hover:bg-white/5 transition-colors cursor-pointer">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? t("copied") : t("copy")}
        </button>
      </div>
    </div>
  );
}

export default function SignupPage() {
  const t = useTranslations("auth");
  const router = useRouter();

  const [keys, setKeys] = useState<GeneratedKeys | null>(null);

  function handleGenerate() {
    const sk = generateSecretKey();
    const pk = getPublicKey(sk);

    setKeys({
      nsec: nip19.nsecEncode(sk),
      npub: nip19.npubEncode(pk),
    });
  }

  function handleContinue() {
    if (!keys) return;
    window.localStorage.setItem("bit-txintxa:nsec", keys.nsec);
    router.push("/");
  }

  return (
    <main className="min-h-screen w-full bg-[#050505] text-white flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-neutral-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} />
          {t("backHome")}
        </Link>

        <h1 className="text-3xl font-extrabold tracking-tight mb-2">
          {t("signupTitle")}
        </h1>
        <p className="text-neutral-400 mb-8 leading-relaxed">
          {t("signupSubtitle")}
        </p>

        {!keys ? (
          <button
            type="button"
            onClick={handleGenerate}
            className="w-full bg-orange-500 text-white px-4 py-2.5 rounded-md cursor-pointer hover:bg-orange-600 transition-colors">
            {t("generateBtn")}
          </button>
        ) : (
          <div className="space-y-5">
            <div className="rounded-md border border-orange-500/30 bg-orange-500/5 px-3 py-2.5 text-sm text-orange-200">
              {t("warning")}
            </div>

            <CopyableField label={t("nsecGenerated")} value={keys.nsec} />
            <CopyableField label={t("pubkeyLabel")} value={keys.npub} />

            <button
              type="button"
              onClick={handleContinue}
              className="w-full bg-orange-500 text-white px-4 py-2.5 rounded-md cursor-pointer hover:bg-orange-600 transition-colors">
              {t("continueBtn")}
            </button>
          </div>
        )}

        <p className="mt-6 text-sm text-neutral-500">
          {t("alreadyHaveAccount")}{" "}
          <Link href="/login" className="text-orange-400 hover:text-orange-300">
            {t("loginTitle")}
          </Link>
        </p>
      </div>
    </main>
  );
}
