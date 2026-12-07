import Image from "next/image";
import { useTranslations } from "next-intl";

// Step 1 temporary home page: identity only — no products, no prices,
// no shop. Real pages arrive in later steps.
export default function HomePage() {
  const t = useTranslations("home");
  return (
    <div className="bg-brand-cream/60">
      <section className="mx-auto flex max-w-5xl flex-col items-center px-4 py-12 text-center sm:py-16">
        <Image
          src="/logo.jpg"
          alt={t("logoAlt")}
          width={420}
          height={280}
          priority
          className="h-auto w-full max-w-md rounded-2xl"
        />
        <h1 className="mt-8 text-balance text-3xl font-extrabold leading-snug text-brand-deep sm:text-4xl">
          {t("headline")}
        </h1>
        <span
          aria-hidden="true"
          className="mt-6 h-1 w-24 rounded-full bg-brand-gold"
        />
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-brand-ink sm:text-lg">
          {t("about")}
        </p>
        <p className="mt-8 rounded-full border border-brand-gold/60 bg-white px-4 py-2 text-sm font-semibold text-brand-deep">
          {t("status")}
        </p>
      </section>
    </div>
  );
}
