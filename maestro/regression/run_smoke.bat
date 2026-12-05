@echo off
chcp 65001 >nul
set JAVA_TOOL_OPTIONS=-Dfile.encoding=UTF-8

echo ========================================================
echo        Ghaith Mobile Automation - Smoke Test
echo ========================================================
echo.

echo [1/3] تنظيف جلسات مايسترو السابقة...
del /F /Q "%USERPROFILE%\.maestro\sessions" 2>nul

echo [2/3] فحص الأجهزة المتصلة...
adb devices

echo [3/3] تشغيل اختبار الدخان السريع (Smoke Test)...
echo.
maestro test suites\smoke_test.yaml

echo.
pause
