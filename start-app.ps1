# MEDIQUANTTA E-Commerce Application Startup Script (PowerShell)
# Run this with: powershell -ExecutionPolicy Bypass -File start-app.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "MEDIQUANTTA E-Commerce Application" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is running
Write-Host "[1/4] Checking MongoDB service..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue

if ($mongoService -eq $null) {
    Write-Host "ERROR: MongoDB service not found. Please install MongoDB." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

if ($mongoService.Status -ne "Running") {
    Write-Host "MongoDB is not running. Starting MongoDB..." -ForegroundColor Yellow
    Start-Service -Name "MongoDB"
    Start-Sleep -Seconds 2
    Write-Host "MongoDB started successfully!" -ForegroundColor Green
} else {
    Write-Host "MongoDB is already running." -ForegroundColor Green
}
Write-Host ""

# Kill any existing processes on port 5000 and 3000
Write-Host "[2/4] Checking for existing processes..." -ForegroundColor Yellow
$backendProcess = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
if ($backendProcess) {
    Write-Host "Stopping existing backend server on port 5000..." -ForegroundColor Yellow
    Stop-Process -Id $backendProcess.OwningProcess -Force -ErrorAction SilentlyContinue
}

$frontendProcess = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($frontendProcess) {
    Write-Host "Stopping existing frontend server on port 3000..." -ForegroundColor Yellow
    Stop-Process -Id $frontendProcess.OwningProcess -Force -ErrorAction SilentlyContinue
}
Write-Host ""

# Get script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start Backend Server
Write-Host "[3/4] Starting Backend Server..." -ForegroundColor Yellow
$backendPath = Join-Path $scriptPath "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$backendPath'; Write-Host 'MEDIQUANTTA Backend Server' -ForegroundColor Cyan; npm run dev" -WindowStyle Normal
Write-Host "Backend server starting on http://localhost:5000" -ForegroundColor Green
Write-Host ""

# Wait for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5
Write-Host ""

# Start Frontend Server
Write-Host "[4/4] Starting Frontend Server..." -ForegroundColor Yellow
$frontendPath = Join-Path $scriptPath "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$frontendPath'; Write-Host 'MEDIQUANTTA Frontend Server' -ForegroundColor Cyan; npm start" -WindowStyle Normal
Write-Host "Frontend server starting on http://localhost:3000" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Application is starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "Frontend: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "Two PowerShell windows have been opened:" -ForegroundColor White
Write-Host "  1. Backend Server (port 5000)" -ForegroundColor White
Write-Host "  2. Frontend Server (port 3000)" -ForegroundColor White
Write-Host ""
Write-Host "The application will open in your browser automatically." -ForegroundColor White
Write-Host "Close those PowerShell windows to stop the servers." -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to exit this window"
