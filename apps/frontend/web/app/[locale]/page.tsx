"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { nip19 } from "nostr-tools";
import { Link, useRouter } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const t = useTranslations("auth");
  const router = useRouter();

  const [nsec, setNsec] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      const decoded = nip19.decode(nsec.trim());
      if (decoded.type !== "nsec") {
        throw new Error("not-nsec");
      }
      window.localStorage.setItem("bit-txintxa:nsec", nsec.trim());

      router.push("/");
    } catch {
      setError(t("invalidKey"));
    }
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
          {t("loginTitle")}
        </h1>
        <p className="text-neutral-400 mb-8 leading-relaxed">
          {t("loginSubtitle")}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="nsec"
              className="block text-sm text-neutral-400 mb-2">
              {t("nsecLabel")}
            </label>
            <input
              id="nsec"
              type="password"
              autoComplete="off"
              spellCheck={false}
              value={nsec}
              onChange={(e) => setNsec(e.target.value)}
              placeholder={t("nsecPlaceholder")}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2.5 text-sm placeholder:text-neutral-600 focus:outline-none focus:border-orange-500/60 transition-colors"/>
            {error && (
              <p className="mt-2 text-sm text-red-400">{error}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={!nsec}
            className="w-full bg-orange-500 text-white px-4 py-2.5 rounded-md cursor-pointer hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            {t("loginBtn")}
          </button>
        </form>

        <p className="mt-6 text-sm text-neutral-500">
          {t("noAccount")}{" "}
          <Link href="/signup" className="text-orange-400 hover:text-orange-300">
            {t("signupTitle")}
          </Link>
        </p>
      </div>
    </main>
  );
}
