import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Header({ locale }: { locale: string }) {
  const t = useTranslations("header");
  const otherLocale = locale === "ar" ? "en" : "ar";
  return (
    <header className="border-b border-brand-green/15 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href={`/${locale}`}
          className="flex flex-col leading-tight"
          aria-label={t("brand")}
        >
          <span className="text-xl font-bold text-brand-deep">
            {t("brand")}
          </span>
          <span className="text-xs font-medium text-brand-green">
            {t("tagline")}
          </span>
        </Link>
        <Link
          href={`/${otherLocale}`}
          className="rounded-full border border-brand-green/40 px-3 py-1.5 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
          lang={otherLocale}
        >
          {t("switchTo")}
        </Link>
      </div>
    </header>
  );
}
