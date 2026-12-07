"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("system");
  const locale = useLocale();
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center">
      <h1 className="text-balance text-2xl font-bold text-brand-deep">
        {t("errorTitle")}
      </h1>
      <p className="mt-3 max-w-md text-pretty text-brand-ink/80">
        {t("errorBody")}
      </p>
      {error.digest ? (
        <p className="mt-2 text-xs text-brand-ink/50" dir="ltr">
          {error.digest}
        </p>
      ) : null}
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-brand-green px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
        >
          {t("retry")}
        </button>
        <Link
          href={`/${locale}`}
          className="rounded-full border border-brand-green/40 px-5 py-2.5 font-semibold text-brand-deep transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
        >
          {t("backHome")}
        </Link>
      </div>
    </div>
  );
}
