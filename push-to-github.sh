#!/bin/bash

echo "🚀 Automating GitHub Push Process..."
echo "======================================"

echo ""
echo "📋 Step 1: Checking Git Status..."
git status

echo ""
echo "📋 Step 2: Setting Git Configuration..."
git config --global user.name "VinayKandalkar"
git config --global user.email "vinay.kandalkar@example.com"

echo ""
echo "📋 Step 3: Adding All Files..."
git add .

echo ""
echo "📋 Step 4: Creating Commit..."
git commit -m "Initial commit: Revolt Motors AI Voice Assistant with Gemini Live API integration"

echo ""
echo "📋 Step 5: Setting Branch to Main..."
git branch -M main

echo ""
echo "📋 Step 6: Adding Remote Origin..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/VinayKandalkar/Revolt-Motors-chatbot.git

echo ""
echo "📋 Step 7: Pushing to GitHub..."
echo ""
echo "⚠️  You may be prompted for GitHub credentials"
echo "   Username: VinayKandalkar"
echo "   Password: Use your GitHub Personal Access Token"
echo ""

if git push -u origin main; then
    echo ""
    echo "🎉 SUCCESS! Your code has been pushed to GitHub!"
    echo ""
    echo "🌐 Repository: https://github.com/VinayKandalkar/Revolt-Motors-chatbot"
    echo ""
    echo "✅ Your Revolt Motors AI Voice Assistant is now live on GitHub!"
    echo "✅ Ready for submission and evaluation!"
else
    echo ""
    echo "❌ Push failed. Please check the error messages above."
    echo ""
    echo "💡 Common solutions:"
    echo "   1. Make sure you're logged into GitHub in your browser"
    echo "   2. Use a Personal Access Token as password"
    echo "   3. Check your internet connection"
fi

echo ""
read -p "Press Enter to continue..."
