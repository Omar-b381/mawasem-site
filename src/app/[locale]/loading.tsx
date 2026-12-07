import { useTranslations } from "next-intl";

export default function Loading() {
  const t = useTranslations("system");
  return (
    <div
      className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-16"
      role="status"
      aria-live="polite"
    >
      <div className="h-6 w-48 animate-pulse rounded bg-brand-green/20" />
      <div className="h-4 w-72 animate-pulse rounded bg-brand-green/10" />
      <div className="h-4 w-56 animate-pulse rounded bg-brand-green/10" />
      <p className="sr-only">{t("loading")}</p>
    </div>
  );
}
