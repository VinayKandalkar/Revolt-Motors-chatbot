@echo off
echo 🚀 Simple GitHub Push Script
echo =============================

echo.
echo 📋 Current Git Status:
git status

echo.
echo 📋 Current Remote:
git remote -v

echo.
echo 🔑 Attempting to push to GitHub...
echo 💡 When prompted, use:
echo    Username: VinayKandalkar
echo    Password: Your Personal Access Token
echo.

git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo 🎉 SUCCESS! Code pushed to GitHub!
) else (
    echo ❌ Push failed. Check the error above.
)

pause
