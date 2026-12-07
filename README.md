# مواسم الخيرات — الموقع التعريفي (المرحلة الأولى)

Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript + next-intl،
عربي (افتراضي، RTL) وإنجليزي على مسارات `/ar` و`/en`.
الموقع تعريفي وعرض منتجات فقط — بلا سلة، بلا دفع، بلا حسابات عملاء، بلا مدونة.

## التشغيل محلياً

```bash
npm install
cp .env.example .env.local   # ثم املأ متغيرات Supabase (الخطوة 2)
npm run dev                  # http://localhost:3000 → يعيد التوجيه إلى /ar
```

الصفحات: `/ar` و`/en`. لا توجد صفحات منتجات بعد — الخطوة 1 هي الـ scaffold والهوية فقط.

## متغيرات البيئة

| المتغير | الاستخدام |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | الرابط العام للموقع (canonical / OG) |
| `NEXT_PUBLIC_SUPABASE_URL` | مشروع Supabase الجديد الخاص بالموقع |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | مفتاح anon للقراءة العامة فقط |

لا يوجد `service_role` في أي مكان في هذا المشروع — المفتاح الخادم لا يدخل كود الواجهة أبداً.

## النشر على Vercel

1. أنشئ مشروعاً جديداً في Vercel من هذا المستودع (Framework: Next.js).
2. أضف متغيرات البيئة الثلاثة من الجدول أعلاه في Project Settings → Environment Variables.
3. Deploy. لا حاجة لأي إعداد بناء مخصص (`npm run build` هو الافتراضي).

## إضافة منتج جديد (من الخطوة 2 فصاعداً)

1. في Supabase Dashboard: أضف صفاً في `products` (الاسم عربي + إنجليزي، الوصف، الصنف).
2. أضف الأحجام في `product_variants` (الحجم، السعر بالجنيه، `is_active=true`).
   - حجم بلا سعر موثّق: اترك السعر فارغاً و`is_active=false` — سيظهر زر «اسأل عن السعر عبر واتساب» وبلا سعر في JSON-LD (انظر `supabase/seed-notes.md`).
3. ارفع صور المنتج إلى bucket `product-images` وأضف صفوفها في `product_images` (صورة رئيسية `is_primary=true`).
4. لا حاجة لإعادة النشر — الصفحات تقرأ من قاعدة البيانات.

## الهوية

انظر `DESIGN.md` (التوكنات الموثقة) و`taste/mawasem/index.html` (لوحة الذوق).
الألوان المعتمدة: ذهبي `#F2A93C` وأخضر `#3F8F52`. الخط: Cairo (بديل Tajawal).
