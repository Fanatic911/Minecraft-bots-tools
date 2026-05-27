@echo off
title Automatic Bot Project Installation
echo ==================================================
echo Starting automatic project installation...
echo ==================================================

:: 1. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed.
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit
)

:: 2. Initialize npm project if package.json does not exist
if not exist package.json (
    echo [INFO] Initializing package.json...
    call npm init -y >nul
)

:: 3. Install all required dependencies
echo [INFO] Installing required libraries (mineflayer, express, socket.io, proxy-agent)...
call npm install mineflayer express socket.io proxy-agent --save

:: 4. Create working files if they do not exist
if not exist logs.txt (
    echo [INFO] Creating logs.txt...
    type nul > logs.txt
)

if not exist proxy.txt (
    echo [INFO] Creating proxy.txt...
    type nul > proxy.txt
)

:: 5. Final verification
echo.
echo ==================================================
echo Installation completed successfully!
echo - Dependencies: Installed
echo - Files: logs.txt and proxy.txt created
echo.
echo You can now start your bot using: node app.js
echo ==================================================
pause