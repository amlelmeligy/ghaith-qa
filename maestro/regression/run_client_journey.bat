@echo off
chcp 65001 >nul
set JAVA_TOOL_OPTIONS=-Dfile.encoding=UTF-8

echo ========================================================
echo   Ghaith Mobile Automation - Client End-to-End Journey
echo   [1] Onboarding --^> [2] Auth --^> [3] Client Home
echo ========================================================
echo.

echo [1/3] تنظيف جلسات مايسترو السابقة...
del /F /Q "%USERPROFILE%\.maestro\sessions" 2>nul

echo [2/3] فحص الأجهزة المتصلة...
adb devices

echo [3/3] بدء تشغيل رحلة العميل الكاملة...
echo.
maestro --device emulator-5554 test suites\client_journey.yaml

echo.
echo ========================================================
echo اكتمل فحص رحلة العميل بنجاح!
echo ========================================================
pause
