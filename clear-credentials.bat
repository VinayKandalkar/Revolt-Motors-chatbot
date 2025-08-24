@echo off
echo 🚫 Clearing All Credentials and Git Config
echo ==========================================

echo.
echo 📋 Step 1: Clearing Git Global Config...
git config --global --unset user.name
git config --global --unset user.email
git config --global --unset credential.helper

echo.
echo 📋 Step 2: Clearing Windows Credentials...
echo 💡 This will open Windows Credential Manager
echo 💡 Look for and remove ALL GitHub credentials
echo 💡 Then close the window and press any key here
echo.
rundll32.exe keymgr.dll,KRShowKeyMgr

echo.
echo 📋 Step 3: Setting Fresh Git Config...
git config --global user.name "VinayKandalkar"
git config --global user.email "vinaykandalkar2@gmail.com"

echo.
echo 📋 Step 4: Current Git Config...
git config --global --list

echo.
echo ✅ Credentials cleared! Now try pushing again.
pause
