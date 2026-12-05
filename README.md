# Ghaith QA

اختبارات تطبيق **غيث** لبيع وتوصيل المياه (`com.quarizm.ghaith`): الاختبار اليدوي، وأتمتة الموبايل بـ Maestro، واختبارات ويب بـ Playwright.

## محتوى المشروع

```text
Ghaith-QA\
├── docs\
│   ├── Mobile-Test-Report.pdf     # تقرير الاختبار
│   ├── Test-Cases.xlsx            # حالات الاختبار (TC-01 → TC-25)
│   └── screenshots\               # صور نتائج التشغيل اليدوي
├── maestro\
│   ├── test-cases\                # flow لكل حالة اختبار من الإكسل (TC-XX.yaml)
│   └── regression\                # أتمتة كاملة حسب الشاشات: العميل والمندوب
└── playwright\                    # فحوصات ويب عامة (smoke)
```

## Maestro (تطبيق الموبايل)

المتطلبات: Maestro CLI، ومحاكي أو جهاز عليه التطبيق.

```cmd
cd maestro\test-cases
maestro test .                          :: كل حالات الاختبار
maestro test . --include-tags=critical  :: الحالات الحرجة بس

cd maestro\regression
run_smoke.bat                           :: فحص سريع
run_all.bat                             :: الانحدار الشامل (عميل + مندوب)
```

تفاصيل كل جزء في الـ README بتاعه: [test-cases](maestro/test-cases/README.md) و [regression](maestro/regression/README.md).

> ⚠️ الاختبارات بتسجل دخول بحساب الاختبار، وبعضها بيعمل طلبات حقيقية. اقرأ [test-cases/README.md](maestro/test-cases/README.md) قبل التشغيل.

## Playwright (الويب)

فحوصات عامة على أي صفحة: إنها بتفتح من غير أخطاء، وليها عنوان، ومفيهاش أخطاء JavaScript ولا صور مكسورة، ومفيش سكرول بالعرض. بتشتغل على شاشة كمبيوتر وشاشة موبايل.

```powershell
cd playwright
npm install
npx playwright install chromium
$env:BASE_URL = "https://your-ghaith-site.com"
npx playwright test
npx playwright show-report
```

لإضافة صفحات تانية للفحص، زوّدها في `PAGES` جوه [tests/smoke.spec.ts](playwright/tests/smoke.spec.ts).
