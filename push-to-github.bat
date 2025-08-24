@echo off
chcp 65001 >nul
echo 🚀 Automating GitHub Push Process...
echo ======================================

echo.
echo 📋 Step 1: Checking Git Status...
git status

echo.
echo 📋 Step 2: Setting Git Configuration...
git config --global user.name "VinayKandalkar"
git config --global user.email "vinaykandalkar2@gmail.com"

echo.
echo 📋 Step 3: Adding All Files...
git add .

echo.
echo 📋 Step 4: Creating Commit...
git commit -m "Initial commit: Revolt Motors AI Voice Assistant with Gemini Live API integration"

echo.
echo 📋 Step 5: Setting Branch to Main...
git branch -M main

echo.
echo 📋 Step 6: Adding Remote Origin...
git remote remove origin 2>nul
git remote add origin https://github.com/VinayKandalkar/Revolt-Motors-chatbot.git

echo.
echo 📋 Step 7: Pushing to GitHub...
echo.
echo ⚠️  You may be prompted for GitHub credentials
echo    Username: VinayKandalkar
echo    Password: Use your GitHub Personal Access Token
echo.
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo 🎉 SUCCESS! Your code has been pushed to GitHub!
    echo.
    echo 🌐 Repository: https://github.com/VinayKandalkar/Revolt-Motors-chatbot
    echo.
    echo ✅ Your Revolt Motors AI Voice Assistant is now live on GitHub!
    echo ✅ Ready for submission and evaluation!
) else (
    echo ❌ Push failed. Please check the error messages above.
    echo.
    echo 💡 Common solutions:
    echo    1. Clear Windows Credential Manager
    echo    2. Restart your computer
    echo    3. Try using GitHub Desktop instead
)

echo.
pause
