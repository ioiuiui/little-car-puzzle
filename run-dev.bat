@echo off
cd /d "%~dp0"
echo Starting Vite dev server...
npm.cmd run dev
if errorlevel 1 (
  echo.
  echo Failed to start dev server.
  pause
)
