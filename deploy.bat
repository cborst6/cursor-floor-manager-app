@echo off
echo 🚀 Building Territory Manager Application...
echo.

echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo 🔨 Building application...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo ✅ Build completed successfully!
echo.
echo 🌐 To start the development server, run: npm run dev
echo 🚀 To preview the build, run: npm run preview
echo.
echo 📁 Build files are located in the 'dist' folder
echo.
pause
