@echo off
echo ========================================
echo Stopping MEDIQUANTTA Application
echo ========================================
echo.

REM Stop processes on port 5000 (Backend)
echo Stopping Backend Server (port 5000)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    if not errorlevel 1 (
        echo Backend server stopped.
    )
)

REM Stop processes on port 3000 (Frontend)
echo Stopping Frontend Server (port 3000)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
    if not errorlevel 1 (
        echo Frontend server stopped.
    )
)

echo.
echo ========================================
echo Application stopped successfully!
echo ========================================
echo.
pause
