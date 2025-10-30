@echo off
echo ========================================
echo  eMall Database Backup Script
echo ========================================
echo.

REM Check if database exists
if not exist data\emall-dev.sqlite (
    echo ERROR: Database file not found at data\emall-dev.sqlite
    echo.
    echo Press any key to exit...
    pause > nul
    exit /b 1
)

REM Create timestamp
set TIMESTAMP=%date:~-4%%date:~3,2%%date:~0,2%_%time:~0,2%%time:~3,2%%time:~6,2%
set TIMESTAMP=%TIMESTAMP: =0%

REM Create backup
echo Creating backup...
copy data\emall-dev.sqlite data\emall-dev.sqlite.backup.%TIMESTAMP% > nul

if %errorlevel% equ 0 (
    echo ✓ Backup created successfully!
    echo   Location: data\emall-dev.sqlite.backup.%TIMESTAMP%
    echo.
    dir data\emall-dev.sqlite.backup.* | find ".backup."
) else (
    echo ✗ Backup failed!
)

echo.
echo Press any key to exit...
pause > nul
