@echo off
echo ========================================
echo  eMall Database Reset Script
echo ========================================
echo.

REM Check if database exists
if exist data\emall-dev.sqlite (
    echo Creating backup of existing database...
    set TIMESTAMP=%date:~-4%%date:~3,2%%date:~0,2%_%time:~0,2%%time:~3,2%%time:~6,2%
    set TIMESTAMP=%TIMESTAMP: =0%
    copy data\emall-dev.sqlite data\emall-dev.sqlite.backup.%TIMESTAMP% > nul
    echo Backup created: data\emall-dev.sqlite.backup.%TIMESTAMP%
    echo.

    echo Deleting current database...
    del data\emall-dev.sqlite
    echo Database deleted.
    echo.
) else (
    echo No existing database found.
    echo.
)

echo Database will be recreated when you start the backend.
echo.
echo To start the backend with fresh database:
echo   .\mvnw spring-boot:run
echo.
echo Press any key to exit...
pause > nul
