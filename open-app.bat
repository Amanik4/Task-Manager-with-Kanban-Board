@echo off
echo Task Manager with Kanban Board
echo =============================
echo.
echo The development server is running at: http://localhost:5174
echo.
echo Opening the application in your default browser...
echo.
timeout /t 2 /nobreak >nul
start http://localhost:5174
echo Application opened successfully!
echo.
echo Press any key to close this window...
pause >nul