@echo off
echo ========================================
echo MEDIQUANTTA E-Commerce - First Time Setup
echo ========================================
echo.
echo This script will:
echo   1. Install backend dependencies
echo   2. Install frontend dependencies
echo   3. Check MongoDB service
echo   4. Seed the database with products
echo.
pause

REM Install Backend Dependencies
echo.
echo [1/4] Installing Backend Dependencies...
echo ========================================
cd /d "%~dp0backend"
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

REM Install Frontend Dependencies
echo [2/4] Installing Frontend Dependencies...
echo ========================================
cd /d "%~dp0frontend"
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

REM Check MongoDB
echo [3/4] Checking MongoDB Service...
echo ========================================
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
    echo MongoDB is not running. Starting MongoDB...
    net start MongoDB
    if errorlevel 1 (
        echo WARNING: Could not start MongoDB automatically.
        echo Please start MongoDB manually before running the application.
        echo.
    ) else (
        echo MongoDB started successfully!
    )
) else (
    echo MongoDB is already running.
)
echo.

REM Seed Database
echo [4/4] Seeding Database with Products...
echo ========================================
cd /d "%~dp0backend"
call npm run seed
if errorlevel 1 (
    echo WARNING: Database seeding had issues
    echo You may need to run 'npm run seed' manually from the backend folder
) else (
    echo Database seeded successfully!
)
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo   1. Run 'start-app.bat' to start the application
echo   2. Open http://localhost:3000 in your browser
echo   3. Register a new account and start shopping!
echo.
pause
