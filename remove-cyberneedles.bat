@echo off
echo 🚫 REMOVING ALL TRACES OF CYBERNEEDLES
echo ======================================

echo.
echo 📋 Step 1: Stopping all Git processes...
taskkill /f /im git.exe 2>nul
taskkill /f /im git-credential-manager.exe 2>nul
taskkill /f /im git-credential-manager-core.exe 2>nul

echo.
echo 📋 Step 2: Clearing Git Global Configuration...
git config --global --unset user.name
git config --global --unset user.email
git config --global --unset credential.helper
git config --global --unset credential.manager
git config --global --unset credential.helper.manager
git config --global --unset credential.helper.manager-core

echo.
echo 📋 Step 3: Clearing Windows Credential Manager...
echo 💡 Opening Windows Credential Manager...
echo 💡 Look for and remove ALL credentials containing:
echo    - cyberneedles
echo    - github
echo    - git
echo 💡 Close the window when done, then press any key here
echo.
rundll32.exe keymgr.dll,KRShowKeyMgr

echo.
echo 📋 Step 4: Clearing Windows Credential Locker...
echo 💡 Opening Windows Credential Locker...
echo 💡 Look for and remove ALL credentials containing:
echo    - cyberneedles
echo    - github
echo    - git
echo 💡 Close the window when done, then press any key here
echo.
cmdkey /list

echo.
echo 📋 Step 5: Clearing Git Credential Cache...
git config --global credential.helper ""
git config --global credential.helper manager-core

echo.
echo 📋 Step 6: Setting Fresh Git Configuration...
git config --global user.name "VinayKandalkar"
git config --global user.email "vinaykandalkar2@gmail.com"

echo.
echo 📋 Step 7: Current Git Configuration...
git config --global --list

echo.
echo ✅ All cyberneedles traces should be removed!
echo 💡 Now try pushing again: git push -u origin main
echo.
pause
