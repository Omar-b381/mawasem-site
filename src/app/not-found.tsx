import Link from "next/link";

// Root-level 404 (outside any locale): keep it minimal and branded.
export default function RootNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-4 text-center font-sans">
        <p className="text-6xl font-extrabold text-[#f2a93c]" dir="ltr">
          404
        </p>
        <h1 className="text-2xl font-bold text-[#14532d]">
          الصفحة غير موجودة
        </h1>
        <Link
          href="/ar"
          className="rounded-full bg-[#3f8f52] px-5 py-2.5 font-semibold text-white"
        >
          العودة للرئيسية
        </Link>
      </body>
    </html>
  );
}
