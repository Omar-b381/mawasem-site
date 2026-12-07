import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="bg-brand-deep text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-6 text-sm">
        <p className="font-bold">{t("brand")}</p>
        <p className="opacity-80">{t("address")}</p>
        <p className="mt-2 text-xs opacity-60">
          {t("copyright", { year: 2026 })} · {t("status")}
        </p>
      </div>
    </footer>
  );
}
