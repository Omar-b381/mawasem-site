import type { Metadata } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { routing } from "@/i18n/routing";

// Self-hosted fonts (next/font/google cannot reach Google Fonts from this
// environment, and self-hosting also avoids a render-blocking CDN request).
// Files: OFL-licensed Cairo (variable) and Tajawal, via Fontsource.
const cairo = localFont({
  src: [
    {
      path: "../fonts/cairo-arabic-wght-normal.woff2",
      weight: "200 1000",
      style: "normal",
    },
    {
      path: "../fonts/cairo-latin-wght-normal.woff2",
      weight: "200 1000",
      style: "normal",
    },
  ],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = localFont({
  src: [
    { path: "../fonts/tajawal-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-arabic-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-arabic-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-arabic-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../fonts/tajawal-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-tajawal",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "ar"
    ? {
        title: "مواسم الخيرات | عسل طبيعي ومنتجات غذائية طبيعية",
        description:
          "مواسم الخيرات — منتجات غذائية طبيعية بمنهج علمي وفقاً للتحاليل المعملية بالمراكز المتخصصة.",
      }
    : {
        title: "Mawasem El Khairat | Natural Honey & Natural Food Products",
        description:
          "Mawasem El Khairat — natural food products, following a scientific approach backed by laboratory analysis at specialized centers.",
      };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "ar" | "en")) {
    notFound();
  }
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <body
        className={`${cairo.variable} ${tajawal.variable} antialiased min-h-dvh flex flex-col`}
      >
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
