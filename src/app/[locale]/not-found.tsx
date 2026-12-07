import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("system");
  const locale = useLocale();
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-brand-gold" dir="ltr">
        404
      </p>
      <h1 className="mt-4 text-balance text-2xl font-bold text-brand-deep">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-3 max-w-md text-pretty text-brand-ink/80">
        {t("notFoundBody")}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-6 rounded-full bg-brand-green px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
