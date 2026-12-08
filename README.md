# ڤيلا كونتنت

موقع تعريفي ثابت لڤيلا كونتنت، استوديو محتوى عن بُعد لصالونات وعيادات التجميل في بغداد. العربية هي الأصل، والإنجليزية تبديل في الصفحة نفسها. الاتجاه من اليمين مع خصائص CSS المنطقية.

النشر المستهدف: [https://Yousuf7wise.github.io/vela-content/](https://Yousuf7wise.github.io/vela-content/) عبر GitHub Actions عند الدفع إلى `main`.

مرة واحدة، من حساب يملك إدارة المستودع: [Settings → Pages](https://github.com/Yousuf7wise/vela-content/settings/pages) واجعلوا Source هي **GitHub Actions**، ثم أعيدوا تشغيل workflow «Deploy to GitHub Pages». رمز `GITHUB_TOKEN` لا يستطيع إنشاء موقع Pages بنفسه.

## معاينة محلية

من جذر المستودع:

```bash
python3 -m http.server 4173
```

ثم افتحوا `http://127.0.0.1:4173/`. المسارات نسبية حتى يعمل الموقع تحت المسار `/vela-content/`.

## ما يُستبدل قبل الإطلاق الحقيقي

ابحثوا عن هذين النصين واستبدلوهما في `index.html`:

- رقم واتساب التوضيحي `9647700000000` (يظهر في الروابط وفي `data-wa`)
- حساب إنستغرام التوضيحي `vela.content`

أسعار الباقات (الرف، الصالة، الدار) أمثلة مكتوب عليها «مثال»، وليست عرض سعر. اقتباسات قسم «شكل الشهادة» نماذج صياغة، وليست شهادات عملاء.

## الخطوط

Amiri وAref Ruqaa وIBM Plex Sans Arabic وFraunces، بترخيص SIL OFL 1.1. التفاصيل في `assets/fonts/COPYRIGHT.txt`.
