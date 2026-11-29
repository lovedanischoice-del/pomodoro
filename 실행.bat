@echo off
setlocal EnableExtensions
title Bbangmodoro Original [Port 5292]
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  pause
  exit /b 1
)
echo ================================================================
echo   [Bbangmodoro Original] Starting on http://127.0.0.1:5292
echo ================================================================
start "" cmd /c "ping 127.0.0.1 -n 2 >nul 2>nul & start http://127.0.0.1:5292"
node scripts/serve.mjs
endlocal
