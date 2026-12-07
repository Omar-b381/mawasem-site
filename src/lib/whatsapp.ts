// WhatsApp order links (wa.me). The number comes from site_settings
// (01068057881) and is normalised to international format here:
// Egyptian mobile 01xxxxxxxxx -> 201xxxxxxxxx. No number is hardcoded
// for ordering — only this formatting rule.

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return `20${digits.slice(1)}`;
  return digits;
}

export function buildWhatsAppLink(number: string, message: string): string {
  return `https://wa.me/${normalizeWhatsAppNumber(number)}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(
  locale: string,
  productName: string,
  variantLabel: string,
  priceEgp: number,
  productUrl: string,
): string {
  if (locale === "ar") {
    return `مرحباً مواسم الخيرات، أريد طلب: ${productName} — ${variantLabel} — ${priceEgp} جنيه. رابط المنتج: ${productUrl}`;
  }
  return `Hello Mawasem El Khairat, I would like to order: ${productName} — ${variantLabel} — EGP ${priceEgp}. Product link: ${productUrl}`;
}

export function askPriceMessage(
  locale: string,
  productName: string,
  variantLabel: string,
  productUrl: string,
): string {
  if (locale === "ar") {
    return `مرحباً مواسم الخيرات، أريد الاستفسار عن سعر: ${productName} — ${variantLabel}. رابط المنتج: ${productUrl}`;
  }
  return `Hello Mawasem El Khairat, I would like to ask about the price of: ${productName} — ${variantLabel}. Product link: ${productUrl}`;
}
