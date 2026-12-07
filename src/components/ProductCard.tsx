"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/lib/supabase";
import { getPublicImageUrl } from "@/lib/supabase";
import {
  askPriceMessage,
  buildWhatsAppLink,
  orderMessage,
} from "@/lib/whatsapp";
import ProductPlaceholder from "@/components/ProductPlaceholder";

function formatPrice(price: number): string {
  return price.toLocaleString("en-US");
}

export default function ProductCard({
  product,
  categoryName,
  locale,
  whatsappNumber,
  siteUrl,
}: {
  product: Product;
  categoryName: string;
  locale: string;
  whatsappNumber: string | null;
  siteUrl: string | null;
}) {
  const t = useTranslations("products");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const name = locale === "ar" ? product.name_ar : (product.name_en ?? product.name_ar);
  const variants = product.variants;
  const selected =
    variants.find((v) => v.id === selectedId) ?? variants[0] ?? null;
  const primaryImage =
    product.images.find((img) => img.is_primary) ?? product.images[0] ?? null;

  const priced = variants.filter((v) => v.price_egp !== null);
  const minPrice =
    priced.length > 0
      ? Math.min(...priced.map((v) => v.price_egp as number))
      : null;

  // Product page arrives in Step 4; until then the WhatsApp message links
  // to the products section of the home page.
  const productUrl = siteUrl
    ? `${siteUrl}/${locale}#products`
    : `/${locale}#products`;

  const selectedLabel =
    selected !== null
      ? locale === "ar"
        ? selected.label_ar
        : (selected.label_en ?? selected.label_ar)
      : name;

  const orderLink =
    whatsappNumber !== null && selected !== null && selected.price_egp !== null
      ? buildWhatsAppLink(
          whatsappNumber,
          orderMessage(locale, name, selectedLabel, selected.price_egp, productUrl),
        )
      : null;
  const askLink =
    whatsappNumber !== null
      ? buildWhatsAppLink(
          whatsappNumber,
          askPriceMessage(locale, name, selectedLabel, productUrl),
        )
      : null;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-brand-green/15 bg-white">
      {primaryImage !== null ? (
        <Image
          src={getPublicImageUrl(primaryImage.storage_path)}
          alt={
            locale === "ar"
              ? (primaryImage.alt_ar ?? name)
              : (primaryImage.alt_en ?? primaryImage.alt_ar ?? name)
          }
          width={800}
          height={600}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <ProductPlaceholder label={name} />
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-medium text-brand-green">{categoryName}</p>
          <h3 className="mt-1 text-balance text-lg font-bold leading-snug text-brand-deep">
            {name}
          </h3>
        </div>

        {variants.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-brand-ink/70">
              {t("selectSize")}
            </p>
            <div
              className="mt-2 flex flex-wrap gap-2"
              role="group"
              aria-label={t("selectSize")}
            >
              {variants.map((v) => {
                const label =
                  locale === "ar" ? v.label_ar : (v.label_en ?? v.label_ar);
                const isSelected = selected?.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(v.id)}
                    className={
                      isSelected
                        ? "rounded-full bg-brand-green px-3 py-1.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
                        : "rounded-full border border-brand-green/40 px-3 py-1.5 text-sm font-semibold text-brand-deep hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
                    }
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-1">
          {selected !== null && selected.price_egp !== null ? (
            <p className="text-lg font-extrabold tabular-nums text-brand-deep">
              {formatPrice(selected.price_egp)}{" "}
              <span className="text-sm font-semibold">{t("currency")}</span>
              {minPrice !== null && selected.price_egp > minPrice && (
                <span className="ms-2 text-xs font-medium text-brand-ink/60">
                  {t("startsFrom")} {formatPrice(minPrice)} {t("currency")}
                </span>
              )}
            </p>
          ) : (
            <p className="text-sm font-semibold text-brand-ink/70">
              {t("noPriceYet")}
            </p>
          )}

          {orderLink !== null ? (
            <a
              href={orderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-green px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            >
              {t("orderViaWhatsApp")}
            </a>
          ) : askLink !== null ? (
            <a
              href={askLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-gold px-4 py-2.5 text-center text-sm font-bold text-brand-ink transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              {t("askPrice")}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
