import Link from "next/link";
import { useTranslations } from "next-intl";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const NAV_KEYS = ["products", "why", "quality", "faq", "contact"] as const;

export default function Footer({
  locale,
  whatsappNumber,
}: {
  locale: string;
  whatsappNumber: string | null;
}) {
  const t = useTranslations("footer");
  return (
    <footer className="bg-brand-deep text-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-sm sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <p className="text-base font-bold">{t("brand")}</p>
          <p className="opacity-80">{t("tagline")}</p>
          <p className="mt-2 leading-relaxed opacity-80">{t("address")}</p>
          {whatsappNumber !== null && (
            <p className="mt-2">
              <a
                href={buildWhatsAppLink(
                  whatsappNumber,
                  locale === "ar"
                    ? "مرحباً، أريد الاستفسار عن منتجات مواسم الخيرات"
                    : "Hello Mawasem El Khairat, I would like to ask about your products",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-gold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                dir="ltr"
              >
                {whatsappNumber}
              </a>
            </p>
          )}
        </div>
        <nav aria-label={t("navLabel")}>
          <ul className="flex flex-col gap-2">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <Link
                  href={`/${locale}#${key}`}
                  className="opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs opacity-60">
          {t("copyright", { year: 2026 })}
        </p>
      </div>
    </footer>
  );
}
