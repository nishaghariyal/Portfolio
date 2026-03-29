# PowerShell script to run the 3D Portfolio Website Server

Write-Host "Starting 3D Portfolio Website Server..." -ForegroundColor Green
Write-Host ""
Write-Host "Navigate to: http://localhost:8000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Change to the script directory
Set-Location (Split-Path -Parent $MyInvocation.MyCommand.Path)

# Start Python HTTP server
& python -m http.server 8000
