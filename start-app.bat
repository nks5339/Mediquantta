@echo off
echo ========================================
echo MEDIQUANTTA E-Commerce Application
echo ========================================
echo.

REM Check if MongoDB is running
echo [1/4] Checking MongoDB service...
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
    echo MongoDB is not running. Starting MongoDB...
    net start MongoDB
    if errorlevel 1 (
        echo ERROR: Failed to start MongoDB. Please start it manually.
        pause
        exit /b 1
    )
    echo MongoDB started successfully!
) else (
    echo MongoDB is already running.
)
echo.

REM Kill any existing processes on port 5000 and 3000
echo [2/4] Checking for existing processes...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do (
    echo Stopping existing backend server on port 5000...
    taskkill /F /PID %%a >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    echo Stopping existing frontend server on port 3000...
    taskkill /F /PID %%a >nul 2>&1
)
echo.

REM Start Backend Server
echo [3/4] Starting Backend Server...
cd /d "%~dp0backend"
start "MEDIQUANTTA Backend" cmd /k "echo MEDIQUANTTA Backend Server && echo. && npm run dev"
echo Backend server starting on http://localhost:5000
echo.

REM Wait a bit for backend to start
echo Waiting for backend to initialize...
timeout /t 5 /nobreak >nul
echo.

REM Start Frontend Server
echo [4/4] Starting Frontend Server...
cd /d "%~dp0frontend"
start "MEDIQUANTTA Frontend" cmd /k "echo MEDIQUANTTA Frontend Server && echo. && npm start"
echo Frontend server starting on http://localhost:3000
echo.

echo ========================================
echo Application is starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Two terminal windows have been opened:
echo   1. Backend Server (port 5000)
echo   2. Frontend Server (port 3000)
echo.
echo The application will open in your browser automatically.
echo Close those terminal windows to stop the servers.
echo.
echo Press any key to exit this window...
pause >nul
