@echo off
chcp 65001 >nul
echo 🚀 Revolt Motors AI Voice Assistant - Deployment Script
echo ========================================================

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

REM Check Node.js version
for /f "tokens=1,2 delims=." %%a in ('node -v') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
if %NODE_VERSION% lss 16 (
    echo ❌ Node.js version %NODE_VERSION% detected. Please upgrade to v16 or higher.
    pause
    exit /b 1
)

echo ✅ Node.js detected

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ npm detected

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Check if .env file exists
if not exist .env (
    echo ⚠️  .env file not found. Creating from template...
    copy config.env.example .env
    echo 📝 Please edit .env file and add your Gemini API key:
    echo    GEMINI_API_KEY=your_actual_api_key_here
    echo.
    echo 🔑 Get your API key from: https://aistudio.google.com/
    echo.
    pause
)

REM Test the setup
echo 🧪 Testing Gemini API connection...
node test-setup.js

if %errorlevel% neq 0 (
    echo ❌ Setup test failed. Please check your configuration.
    pause
    exit /b 1
)

echo.
echo 🎉 Deployment completed successfully!
echo.
echo 📋 To start the application:
echo    npm start          # Production mode
echo    npm run dev        # Development mode with auto-reload
echo.
echo 🌐 The application will be available at: http://localhost:3000
echo.
echo 💡 Tips:
echo    - Allow microphone permissions in your browser
echo    - Use the microphone button for voice chat
echo    - Type in the text input for text-based chat
echo    - Press Space to toggle voice recording
echo    - Press Escape to stop recording
echo.
echo 🔧 For troubleshooting, check the README.md file
pause
