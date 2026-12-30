@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   MRV Portfolio - One-Click Local Launcher
echo ============================================
echo.

where python >nul 2>nul
if %errorlevel% equ 0 (
    echo Starting local server with Python... Your default browser will open automatically.
    echo Press Ctrl+C in this window to stop the server.
    echo.
    python server.py --open --auto-port
    if %errorlevel% neq 0 pause
    exit /b %errorlevel%
)

py -3 --version >nul 2>nul
if %errorlevel% equ 0 (
    echo Starting local server with Python Launcher... Your default browser will open automatically.
    echo Press Ctrl+C in this window to stop the server.
    echo.
    py -3 server.py --open --auto-port
    if %errorlevel% neq 0 pause
    exit /b %errorlevel%
)

echo [INFO] Python 3 was not found on PATH.
echo Opening index.html directly in your default browser instead...
echo (Install Python 3.10+ with "Add python.exe to PATH" if you want http://localhost serving.)
echo.
start "" "%~dp0index.html"
exit /b 0
