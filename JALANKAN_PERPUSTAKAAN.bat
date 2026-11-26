@echo off
title Perpustakaan SMA Negeri 5 Kupang
cd /d "C:\Users\User\Downloads\Sistem Perpustakaan SMA 5 Kupang"
echo =========================================================
echo    MENYALAKAN SISTEM PERPUSTAKAAN SMAN 5 KUPANG...
echo =========================================================
echo.
echo Sedang membuka browser ke: http://localhost:3000/portal ...
echo.
timeout /t 2 >nul
start http://localhost:3000/portal
"C:\Program Files\nodejs\node.exe" server.js
pause
