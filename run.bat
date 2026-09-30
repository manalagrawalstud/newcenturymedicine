@echo off
title New Century Medicine - Website
cd /d "%~dp0"

echo ==================================================
echo   New Century Medicine - starting your website
echo ==================================================
echo.

REM Install dependencies on first run (or if they are missing)
if not exist "node_modules\next" (
  echo First-time setup: installing dependencies...
  echo This can take a couple of minutes. Please wait.
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo Setup failed. Please install Node.js from https://nodejs.org and try again.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo Opening http://localhost:3000 in your browser...
echo (If it shows an error at first, wait a few seconds and refresh.)
echo.

REM Open the browser after a short delay so the server has time to start
start "" cmd /c "timeout /t 5 >nul && start http://localhost:3000"

echo Starting the server. To stop it, press Ctrl + C or close this window.
echo.
call npm run dev

echo.
echo The server has stopped.
pause
