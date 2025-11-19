@echo off
REM Quick Icon Creation Script for Windows
REM This script helps you create PNG icons from SVG

echo.
echo ========================================
echo   Graph Gazer - Icon Creation Helper
echo ========================================
echo.

REM Check if ImageMagick is installed
where convert >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ImageMagick is not installed or not in PATH.
    echo.
    echo Please choose ONE of these options:
    echo.
    echo OPTION 1 - Online Converter [EASIEST]:
    echo   1. Visit: https://svgtopng.com/
    echo   2. Upload: public\icon.svg
    echo   3. Convert to 128x128 and save as: icon128.png
    echo   4. Repeat for 48x48 and save as: icon48.png
    echo   5. Repeat for 16x16 and save as: icon16.png
    echo   6. Move all PNG files to public\ folder
    echo.
    echo OPTION 2 - Install ImageMagick:
    echo   1. Visit: https://imagemagick.org/script/download.php
    echo   2. Download Windows installer
    echo   3. Install and add to PATH
    echo   4. Run this script again
    echo.
    pause
    exit /b 1
)

REM ImageMagick is installed
echo ImageMagick found! Creating icons...
echo.

cd public

if not exist icon.svg (
    echo ERROR: icon.svg not found in public folder!
    echo Please make sure icon.svg exists.
    pause
    exit /b 1
)

echo Creating icon16.png...
convert icon.svg -resize 16x16 icon16.png

echo Creating icon48.png...
convert icon.svg -resize 48x48 icon48.png

echo Creating icon128.png...
convert icon.svg -resize 128x128 icon128.png

cd ..

echo.
echo ========================================
echo   Icons created successfully!
echo ========================================
echo.
echo Files created in public\ folder:
echo   - icon16.png
echo   - icon48.png
echo   - icon128.png
echo.
echo Next steps:
echo   1. Run: npm install
echo   2. Run: npm run build
echo   3. Load extension in Chrome
echo.
pause
