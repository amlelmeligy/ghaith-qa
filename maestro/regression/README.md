# مشروع الأتمتة الشامل لتطبيق مياه غيث (Ghaith Automation)

تم بناء هذا المشروع بناءً على مستندات متطلبات العمل والتصميم الفني لتطبيق **غيث** (تطبيق بيع وتوصيل المياه للعملاء).

---

## 📁 هيكلية المشروع (Project Architecture)

```text
maestro\regression\
├── config\
│   └── env.yaml                         # متغيرات البيئة (رقم الاختبار، التايم أوت)
├── flows\
│   ├── 00_onboarding\                   # شاشات البداية والترحيب
│   │   ├── 01_welcome_screens.yaml      # تصفح شاشات الترحيب الثلاث
│   │   └── 02_choose_role.yaml          # اختيار نوع الحساب (مستخدم / مندوب)
│   ├── 01_auth\                         # تسجيل الدخول وتأكيد الهوية
│   │   ├── 01_login_client.yaml         # تسجيل دخول العميل برقم الجوال
│   │   ├── 02_login_delegate.yaml       # تسجيل دخول المندوب المعتمد
│   │   ├── 03_verify_otp.yaml           # إدخال وتأكيد رمز التحقق (OTP)
│   │   └── 04_complete_profile.yaml     # إكمال بيانات الحساب أو الدخول كزائر
│   ├── 02_client_flows\                 # رحلة العميل بالكامل
│   │   ├── 01_location_and_map.yaml     # تحديد الموقع عبر الخريطة والمدينة
│   │   ├── 02_home_screen.yaml          # الرئيسية، البانرات والبحث
│   │   ├── 03_product_details_and_min_qty.yaml # فحص تفاصيل المنتج والحد الأدنى
│   │   ├── 04_cart_and_schedule.yaml    # السلة واختيار مواعيد التقويم الذكي
│   │   ├── 05_checkout_and_payment.yaml # الدفع (كاش أولاً، أونلاين، محفظة)
│   │   ├── 06_orders_tracking.yaml      # تتبع دورة حياة الطلب وحالاته
│   │   ├── 07_cancel_order_with_reason.yaml # إلغاء الطلب مع سبب إجباري
│   │   ├── 08_client_chat.yaml          # شات العميل مع المندوب
│   │   ├── 09_wallet_and_referral.yaml  # المحفظة ونقاط دعوة صديق
│   │   └── 10_profile_and_saved_addresses.yaml # العناوين والصفحات الثابتة
│   └── 03_delegate_flows\               # رحلة المندوب بالكامل
│       ├── 01_delegate_home_and_calendar.yaml # لوحة المندوب وسعة الساعات
│       ├── 02_delegate_orders_list.yaml # قائمة الطلبات والترتيب الذكي
│       ├── 03_order_execution_and_status_change.yaml # بدء التوصيل وتحديث الحالة
│       ├── 04_modify_delivery_time.yaml # تعديل الموعد بناءً على طلب العميل
│       ├── 05_delegate_chat_and_reports.yaml # شات المندوب والبلاغات
│       └── 06_delivered_and_rating.yaml # تأكيد التسليم وتقييم العميل
├── suites\                              # حزم الاختبار
│   ├── smoke_test.yaml                  # فحص سريع للاستقرار
│   ├── client_journey.yaml              # رحلة العميل من البداية للرئيسية
│   └── full_regression.yaml             # فحص شامل لجميع الواجهات
├── run_all.bat                          # ملف التشغيل الشامل بنقرة واحدة
├── run_client_journey.bat               # تشغيل رحلة العميل
└── run_smoke.bat                        # ملف التشغيل السريع
```

---

## 🚀 طريقة التشغيل (How to Run)

### الخيار الأسهل:
اضغط نقراً مزدوجاً على الملف:
```cmd
run_all.bat
```
أو لتشغيل الفحص السريع:
```cmd
run_smoke.bat
```

### أو من سطر الأوامر (CMD):
```cmd
cd maestro\regression
maestro test suites\smoke_test.yaml
```
