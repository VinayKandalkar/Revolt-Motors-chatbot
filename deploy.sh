#!/bin/bash

echo "🚀 Revolt Motors AI Voice Assistant - Deployment Script"
echo "========================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version $NODE_VERSION detected. Please upgrade to v16 or higher."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp config.env.example .env
    echo "📝 Please edit .env file and add your Gemini API key:"
    echo "   GEMINI_API_KEY=your_actual_api_key_here"
    echo ""
    echo "🔑 Get your API key from: https://aistudio.google.com/"
    echo ""
    read -p "Press Enter after you've added your API key..."
fi

# Test the setup
echo "🧪 Testing Gemini API connection..."
node test-setup.js

if [ $? -ne 0 ]; then
    echo "❌ Setup test failed. Please check your configuration."
    exit 1
fi

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "📋 To start the application:"
echo "   npm start          # Production mode"
echo "   npm run dev        # Development mode with auto-reload"
echo ""
echo "🌐 The application will be available at: http://localhost:3000"
echo ""
echo "💡 Tips:"
echo "   - Allow microphone permissions in your browser"
echo "   - Use the microphone button for voice chat"
echo "   - Type in the text input for text-based chat"
echo "   - Press Space to toggle voice recording"
echo "   - Press Escape to stop recording"
echo ""
echo "🔧 For troubleshooting, check the README.md file"
