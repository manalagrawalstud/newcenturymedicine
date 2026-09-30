@echo off
title New Century Medicine - Website
cd /d "%~dp0"

echo ============================================
echo   New Century Medicine - Website launcher
echo ============================================
echo.

REM Install dependencies on first run (or if node_modules is missing)
if not exist "node_modules\next" (
  echo Installing dependencies. This happens only the first time and may
  echo take a couple of minutes...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency install failed. Make sure Node.js is installed: https://nodejs.org
    echo.
    pause
    exit /b 1
  )
)

echo.
echo Starting the development server...
echo.
echo   Open this address in your browser:  http://localhost:3000
echo   To stop the server, press Ctrl + C or just close this window.
echo.

call npm run dev

echo.
echo The server has stopped.
pause
