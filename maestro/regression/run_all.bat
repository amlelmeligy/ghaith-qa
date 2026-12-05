@echo off
chcp 65001 >nul
set JAVA_TOOL_OPTIONS=-Dfile.encoding=UTF-8

echo ========================================================
echo        Ghaith Mobile Automation - Full Regression
echo ========================================================
echo.

echo [1/3] تنظيف جلسات مايسترو السابقة...
del /F /Q "%USERPROFILE%\.maestro\sessions" 2>nul

echo [2/3] فحص الأجهزة المتصلة...
adb devices

echo [3/3] بدء تشغيل حزمة الاختبارات الشاملة لتطبيق غيث...
echo.
maestro test suites\full_regression.yaml

echo.
echo ========================================================
echo تم الانتهاء من فحص واجهات تطبيق غيث!
echo ========================================================
pause
 