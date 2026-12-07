-- Mawasem El Khairat — Phase 1 seed (test data, Omar-approved sources only)
-- Prices: price list 29 Nov 2026 + mawaseem_knowledge sheet, corrected 7 Dec 2026
--   (honey with nuts 180/380/670; dark clover 250g = 110).
-- English names/texts: TBD-review proposals from workspace/mawasem-site-plan/en-texts-tbd.md.
-- Descriptions are NULL until Omar provides approved texts — never invented.
-- Idempotent: re-running the seed does not duplicate rows (ON CONFLICT).

-- ============ categories ============
insert into public.categories (slug, name_ar, name_en, sort_order) values
  ('honey', 'عسل طبيعي', 'Natural Honey', 1),
  ('honey-nuts', 'عسل بالمكسرات', 'Honey with Nuts', 2),
  ('olive-oil', 'زيت زيتون', 'Olive Oil', 3)
on conflict (slug) do nothing;

-- ============ products ============
insert into public.products (category_id, slug, name_ar, name_en, is_featured, sort_order) values
  ((select id from public.categories where slug = 'honey'), 'clover-light', 'عسل برسيم فاتح', 'Light Clover Honey', false, 1),
  ((select id from public.categories where slug = 'honey'), 'clover-dark', 'عسل برسيم غامق', 'Dark Clover Honey', false, 2),
  ((select id from public.categories where slug = 'honey'), 'fennel', 'عسل شمر نقي', 'Pure Fennel Honey', false, 3),
  ((select id from public.categories where slug = 'honey'), 'citrus', 'عسل موالح نقي', 'Pure Citrus Honey', false, 4),
  ((select id from public.categories where slug = 'honey'), 'sidr', 'عسل سدر مصري فاخر', 'Premium Egyptian Sidr Honey', true, 5),
  ((select id from public.categories where slug = 'honey-nuts'), 'honey-nuts', 'عسل بالمكسرات', 'Honey with Nuts', true, 6),
  ((select id from public.categories where slug = 'olive-oil'), 'olive-oil', 'زيت زيتون بكر ممتاز', 'Extra Virgin Olive Oil', false, 7)
on conflict (slug) do nothing;

-- ============ variants ============
-- Honey: 250 / 450 / 920 g
insert into public.product_variants (product_id, label_ar, label_en, price_egp) values
  ((select id from public.products where slug = 'clover-light'), '250 جم', '250g', 100),
  ((select id from public.products where slug = 'clover-light'), '450 جم', '450g', 195),
  ((select id from public.products where slug = 'clover-light'), '920 جم', '920g', 370),
  ((select id from public.products where slug = 'clover-dark'), '250 جم', '250g', 110),
  ((select id from public.products where slug = 'clover-dark'), '450 جم', '450g', 200),
  ((select id from public.products where slug = 'clover-dark'), '920 جم', '920g', 385),
  ((select id from public.products where slug = 'fennel'), '250 جم', '250g', 180),
  ((select id from public.products where slug = 'fennel'), '450 جم', '450g', 340),
  ((select id from public.products where slug = 'fennel'), '920 جم', '920g', 650),
  ((select id from public.products where slug = 'citrus'), '250 جم', '250g', 110),
  ((select id from public.products where slug = 'citrus'), '450 جم', '450g', 200),
  ((select id from public.products where slug = 'citrus'), '920 جم', '920g', 385),
  ((select id from public.products where slug = 'sidr'), '250 جم', '250g', 450),
  ((select id from public.products where slug = 'sidr'), '450 جم', '450g', 870),
  ((select id from public.products where slug = 'sidr'), '920 جم', '920g', 1700),
  ((select id from public.products where slug = 'honey-nuts'), '250 جم', '250g', 180),
  ((select id from public.products where slug = 'honey-nuts'), '450 جم', '450g', 380),
  ((select id from public.products where slug = 'honey-nuts'), '920 جم', '920g', 670),
  -- Olive oil: 250 ml / 500 ml priced; 750 ml has NO documented price -> inactive, price NULL
  ((select id from public.products where slug = 'olive-oil'), '250 مل', '250ml', 250),
  ((select id from public.products where slug = 'olive-oil'), '500 مل', '500ml', 475)
on conflict do nothing;

insert into public.product_variants (product_id, label_ar, label_en, price_egp, is_active) values
  ((select id from public.products where slug = 'olive-oil'), '750 مل', '750ml', null, false)
on conflict do nothing;

-- ============ FAQs (6 proposed, Arabic approved as draft; English TBD-review) ============
insert into public.faqs (question_ar, question_en, answer_ar, answer_en, sort_order) values
  ('ما المنتجات المتوفرة في مواسم الخيرات؟',
   'What products does Mawasem El Khairat offer?',
   'عسل طبيعي (برسيم فاتح، برسيم غامق، شمر، موالح، سدر)، وعسل بالمكسرات، وزيت زيتون بكر ممتاز. الزيتون المخلل غير متوفر حالياً.',
   'Natural honey (light clover, dark clover, fennel, citrus, sidr), honey with nuts, and extra virgin olive oil. Pickled olives are currently unavailable.', 1),
  ('ما الأحجام المتوفرة للعسل؟',
   'What sizes is the honey available in?',
   '250 جم و450 جم و920 جم لمعظم أنواع العسل. الأسعار: تبدأ من 100 جنيه (برسيم فاتح 250 جم) — والسعر الكامل لكل حجم يظهر في صفحة كل منتج.',
   '250g, 450g and 920g for most honey types. The full price for each size appears on the product page.', 2),
  ('كيف أطلب؟',
   'How do I order?',
   'من صفحة المنتج، اختر الحجم ثم اضغط «اطلب عبر واتساب»؛ ستفتح رسالة جاهزة فيها اسم المنتج والحجم والسعر ورابط الصفحة، وترسلها إلينا مباشرة.',
   'On the product page, choose a size, then tap "Order via WhatsApp". A ready message opens with the product name, size, price and page link — just send it to us.', 3),
  ('ما زيت الزيتون المتوفر لديكم؟',
   'What olive oil do you have?',
   'زيت زيتون بكر ممتاز بحجم 250 مل (250 جنيه) و500 مل (475 جنيه). حجم 750 مل لم يُحدد سعره بعد — اسألنا عنه عبر واتساب.',
   'Extra virgin olive oil in 250ml (EGP 250) and 500ml (EGP 475). The 750ml price is not set yet — ask us on WhatsApp.', 4),
  ('هل منتجاتكم مختبرة معملياً؟',
   'Are your products laboratory tested?',
   'نعم. منتجاتنا تُحلَّل في مراكز متخصصة (معهد بحوث وقاية النباتات)، وتشمل التحاليل نسبة السكريات والرطوبة وحبوب اللقاح. يمكنك الاطلاع على تقارير الاختبار في صفحة الجودة والشهادات.',
   'Yes. Our products are analyzed at specialized centers (Plant Protection Research Institute), covering sugars, moisture and pollen. You can view the test reports on the Quality & Certificates page.', 5),
  ('أين موقعكم؟',
   'Where are you located?',
   'عزبة النخل، القاهرة، مصر 11761. ويمكنك التواصل معنا عبر واتساب من أي صفحة في الموقع.',
   'Ezbet El Nakhl, Cairo, Egypt 11761. You can also reach us on WhatsApp from any page on the site.', 6)
on conflict do nothing;

-- ============ certificates (Aug 2026 reports only — verified dates; Nov 2026 reports pending file upload) ============
insert into public.certificates (title_ar, title_en, issuer_ar, issuer_en, issued_at, sort_order) values
  ('تقرير تحليل سكريات العسل 960/7/26', 'Honey sugars analysis report 960/7/26',
   'معهد بحوث وقاية النباتات — مركز البحوث الزراعية', 'Plant Protection Research Institute — Agricultural Research Center',
   '2026-08-06', 1),
  ('تقرير تحليل الرطوبة وحبوب اللقاح 1184/7/26', 'Honey moisture and pollen analysis report 1184/7/26',
   'معهد بحوث وقاية النباتات — مركز البحوث الزراعية', 'Plant Protection Research Institute — Agricultural Research Center',
   '2026-08-06', 2)
on conflict do nothing;

-- ============ site settings ============
-- WhatsApp orders number: 01068057881 (from the product label; to be confirmed by Omar with one word).
-- Admin number 01555569562 is management, not an orders channel.
insert into public.site_settings (key, value, value_ar, value_en) values
  ('whatsapp_number', '01068057881', '01068057881', '01068057881'),
  ('admin_phone', '01555569562', '01555569562', '01555569562'),
  ('address', null, '9 على رمضان اغا من شارع الجامع، عزبة النخل خلف سنتر شاهين، بجوار صيدلية العزبي', '9 Ramadan Agha, off El-Gamae St, Ezbet El Nakhl, behind Shaheen Center, next to El-Ezaby Pharmacy'),
  ('brand_name', null, 'مواسم الخيرات', 'Mawasem El Khairat'),
  ('tagline', null, 'ثقة وأصالة', 'Trust & Authenticity')
on conflict (key) do nothing;
