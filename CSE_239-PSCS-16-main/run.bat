@echo off
cd /d "%~dp0"
echo Clearing cache...
rmdir /s /q node_modules\.vite 2>nul
echo Starting server...
call npm run dev
if errorlevel 1 (
    echo.
    echo ERROR OCCURRED!
    echo.
    pause
)
