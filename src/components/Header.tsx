import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const NAV_KEYS = ["products", "why", "quality", "faq", "contact"] as const;

export default function Header({
  locale,
  whatsappNumber,
}: {
  locale: string;
  whatsappNumber: string | null;
}) {
  const t = useTranslations("header");
  const otherLocale = locale === "ar" ? "en" : "ar";
  return (
    <header className="border-b border-brand-green/15 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2"
          aria-label={t("brand")}
        >
          <Image
            src="/logo.jpg"
            alt=""
            width={48}
            height={48}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-brand-deep sm:text-xl">
              {t("brand")}
            </span>
            <span className="text-xs font-medium text-brand-green">
              {t("tagline")}
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {whatsappNumber !== null && (
            <a
              href={buildWhatsAppLink(
                whatsappNumber,
                locale === "ar"
                  ? "مرحباً، أريد الاستفسار عن منتجات مواسم الخيرات"
                  : "Hello Mawasem El Khairat, I would like to ask about your products",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-green px-3 py-1.5 text-sm font-bold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            >
              {t("whatsapp")}
            </a>
          )}
          <Link
            href={`/${otherLocale}`}
            className="rounded-full border border-brand-green/40 px-3 py-1.5 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            lang={otherLocale}
          >
            {t("switchTo")}
          </Link>
        </div>
      </div>
      <nav
        aria-label={t("navLabel")}
        className="border-t border-brand-green/10 bg-white"
      >
        <ul className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 py-2">
          {NAV_KEYS.map((key) => (
            <li key={key} className="shrink-0">
              <Link
                href={`/${locale}#${key}`}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                {t(`nav.${key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
