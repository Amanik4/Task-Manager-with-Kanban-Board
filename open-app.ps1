Write-Host "Task Manager with Kanban Board" -ForegroundColor Green
Write-Host "=============================" -ForegroundColor Green
Write-Host ""
Write-Host "The development server is running at: http://localhost:5174" -ForegroundColor Cyan
Write-Host ""
Write-Host "Opening the application in your default browser..." -ForegroundColor Yellow
Write-Host ""
Start-Sleep -Seconds 2
Start-Process "http://localhost:5174"
Write-Host "Application opened successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "You can close this window. The server will continue running." -ForegroundColor Gray
Write-Host "Press any key to close this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")