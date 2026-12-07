import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  getCategories,
  getCertificates,
  getFaqs,
  getProducts,
  getSiteSettings,
  getWhatsAppNumber,
} from "@/lib/supabase";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import ProductCard from "@/components/ProductCard";

// Live data from Supabase on every request (Step 4+ may add revalidation).
export const dynamic = "force-dynamic";

function formatDate(iso: string | null, locale: string): string {
  if (iso === null) return "";
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  ).format(date);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const tp = await getTranslations({ locale, namespace: "products" });
  const tWhy = await getTranslations({ locale, namespace: "why" });
  const tQuality = await getTranslations({ locale, namespace: "quality" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  const [products, categories, faqs, certificates, settings] =
    await Promise.all([
      getProducts(),
      getCategories(),
      getFaqs(),
      getCertificates(),
      getSiteSettings(),
    ]);

  const whatsappNumber = getWhatsAppNumber(settings);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? null;
  const categoryName = (categoryId: string): string => {
    const c = categories.find((cat) => cat.id === categoryId);
    if (!c) return "";
    return locale === "ar" ? c.name_ar : (c.name_en ?? c.name_ar);
  };
  const faqQuestion = (f: (typeof faqs)[number]): string =>
    locale === "ar" ? f.question_ar : (f.question_en ?? f.question_ar);
  const faqAnswer = (f: (typeof faqs)[number]): string =>
    locale === "ar" ? f.answer_ar : (f.answer_en ?? f.answer_ar);

  const brandName = locale === "ar" ? "مواسم الخيرات" : "Mawasem El Khairat";
  const aboutText = t("about");
  const address =
    locale === "ar"
      ? (settings.address?.value_ar ?? "")
      : (settings.address?.value_en ?? settings.address?.value_ar ?? "");

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandName,
    slogan: locale === "ar" ? "ثقة وأصالة" : "Trust & Authenticity",
    description: aboutText,
    ...(siteUrl !== null ? { url: `${siteUrl}/${locale}` } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: locale === "ar" ? "القاهرة" : "Cairo",
      addressCountry: "EG",
    },
    ...(whatsappNumber !== null
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: whatsappNumber,
            contactType: "sales",
            availableLanguage: ["ar", "en"],
          },
        }
      : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: faqQuestion(f),
      acceptedAnswer: { "@type": "Answer", text: faqAnswer(f) },
    })),
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-brand-cream/60">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-12 text-center sm:py-16">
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
            {aboutText}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {whatsappNumber !== null && (
              <a
                href={buildWhatsAppLink(whatsappNumber, t("whatsappGeneral"))}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                {tp("orderViaWhatsApp")}
              </a>
            )}
            <a
              href={`#products`}
              className="rounded-full border-2 border-brand-gold px-6 py-3 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              {t("browseProducts")}
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-balance text-2xl font-extrabold text-brand-deep sm:text-3xl">
            {tp("title")}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-brand-gold"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryName(product.category_id)}
                locale={locale}
                whatsappNumber={whatsappNumber}
                siteUrl={siteUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Mawasem */}
      <section id="why" className="scroll-mt-24 bg-brand-cream/60">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-balance text-2xl font-extrabold text-brand-deep sm:text-3xl">
            {tWhy("title")}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-brand-gold"
          />
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-brand-ink sm:text-lg">
            {aboutText}
          </p>
          <p className="mt-6 inline-block rounded-full border border-brand-gold/60 bg-white px-4 py-2 text-sm font-semibold text-brand-deep">
            {locale === "ar" ? "ثقة وأصالة" : "Trust & Authenticity"}
          </p>
        </div>
      </section>

      {/* Quality & certificates */}
      <section id="quality" className="scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-balance text-2xl font-extrabold text-brand-deep sm:text-3xl">
            {tQuality("title")}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-brand-gold"
          />
          <ul className="mt-8 flex flex-col gap-4">
            {certificates.map((cert) => (
              <li
                key={cert.id}
                className="rounded-2xl border border-brand-green/15 bg-white p-4"
              >
                <p className="font-bold text-brand-deep">
                  {locale === "ar"
                    ? cert.title_ar
                    : (cert.title_en ?? cert.title_ar)}
                </p>
                <p className="mt-1 text-sm text-brand-ink/70">
                  {locale === "ar"
                    ? (cert.issuer_ar ?? "")
                    : (cert.issuer_en ?? cert.issuer_ar ?? "")}
                  {cert.issued_at !== null &&
                    ` — ${formatDate(cert.issued_at, locale)}`}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-brand-ink/70">
            {tQuality("note")}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-brand-cream/60">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-balance text-2xl font-extrabold text-brand-deep sm:text-3xl">
            {tFaq("title")}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-brand-gold"
          />
          <div className="mt-8 flex flex-col gap-3">
            {faqs.map((f) => (
              <details
                key={f.id}
                className="rounded-2xl border border-brand-green/15 bg-white p-4"
              >
                <summary className="cursor-pointer font-bold text-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green">
                  {faqQuestion(f)}
                </summary>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-brand-ink sm:text-base">
                  {faqAnswer(f)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-balance text-2xl font-extrabold text-brand-deep sm:text-3xl">
            {tContact("title")}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-brand-gold"
          />
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-brand-ink sm:text-lg">
            {address}
          </p>
          {whatsappNumber !== null && (
            <a
              href={buildWhatsAppLink(whatsappNumber, t("whatsappGeneral"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            >
              {tp("orderViaWhatsApp")}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
