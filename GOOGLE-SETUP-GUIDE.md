# دليل تفعيل أكواد جوجل وإطلاق إعلانات Google Ads

تم تجهيز الموقع بجميع أكواد جوجل الأساسية والمتقدمة لتحسين محركات البحث (SEO) وتتبع تحويلات إعلانات جوجل بدقة. قبل رفع الموقع على الاستضافة، قم باستبدال القيم التجريبية التالية بأكواد حسابك الفعلية:

## 1. Google Search Console (أدوات مشرفي المواقع)
في ملف [index.html](index.html):
- ابحث عن: `YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE`
- واستبدلها بكود التحقق (Meta Tag Content) من Google Search Console.
- بعد الرفع، أرسل رابط خريطة الموقع `https://YOUR-DOMAIN.com/sitemap.xml` داخل Google Search Console.

## 2. Google Tag Manager (GTM)
في ملف [index.html](index.html):
- استبدل `GTM-XXXXXXX` في كود `<head>` وكود `<noscript>` داخل `<body>` برقم حاوية GTM الخاصة بك.

## 3. Google Analytics 4 (GA4)
في ملف [index.html](index.html) وملف [js/tracking.js](js/tracking.js):
- استبدل `G-XXXXXXXXXX` بمعرف القياس الخاص بـ GA4.

## 4. Google Ads & Conversion Tracking (أكواد إعلانات جوجل والتحويلات)
في ملف [index.html](index.html) وملف [js/tracking.js](js/tracking.js):
- استبدل `AW-XXXXXXXXXX` برقم حساب Google Ads.
- استبدل `CALL_FORWARDING_LABEL` برمز تحويل مكالمات الموقع (Website Call Conversions) ليتم تتبع المكالمات على الرقم `55361270`.
- في ملف [js/tracking.js](js/tracking.js)، استبدل الرموز التالية بـ Conversion Labels الخاصة بحملتك:
  - `PHONE_CONVERSION_LABEL` (عند الضغط على زر الاتصال)
  - `WHATSAPP_CONVERSION_LABEL` (عند الضغط على زر الواتساب)
  - `LEAD_CONVERSION_LABEL` (عند إرسال المواصفات من مخطط المشروع التفاعلي)

## 5. تحديث اسم النطاق (Domain)
استبدل `YOUR-DOMAIN.com` باسم موقعك الفعلي في:
- [index.html](index.html) (وسوم `canonical` و `og:url` و `JSON-LD`)
- [robots.txt](robots.txt)
- [sitemap.xml](sitemap.xml)
