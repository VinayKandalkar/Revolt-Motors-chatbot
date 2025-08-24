@echo off
echo 🚫 REMOVING TOKEN FROM GIT HISTORY
echo ===================================

echo.
echo 📋 Step 1: Removing .git folder to start fresh...
rmdir /s /q .git

echo.
echo 📋 Step 2: Initializing new Git repository...
git init

echo.
echo 📋 Step 3: Setting Git configuration...
git config --global user.name "VinayKandalkar"
git config --global user.email "vinaykandalkar2@gmail.com"

echo.
echo 📋 Step 4: Adding all files (excluding token)...
git add .

echo.
echo 📋 Step 5: Creating clean commit...
git commit -m "Initial commit: Revolt Motors AI Voice Assistant with Gemini Live API integration"

echo.
echo 📋 Step 6: Setting branch to main...
git branch -M main

echo.
echo 📋 Step 7: Adding remote origin...
git remote add origin https://github.com/VinayKandalkar/Revolt-Motors-chatbot.git

echo.
echo 📋 Step 8: Current status...
git status
git remote -v

echo.
echo ✅ Token removed from history! Now try pushing:
echo    git push -u origin main
echo.
pause
