const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function testGeminiConnection() {
    console.log('🧪 Testing Gemini Live API Connection...\n');
    
    // Check if API key is set
    if (!process.env.GEMINI_API_KEY) {
        console.error('❌ GEMINI_API_KEY not found in environment variables');
        console.log('Please create a .env file with your API key:');
        console.log('GEMINI_API_KEY=your_api_key_here');
        return;
    }
    
    try {
        // Initialize Gemini AI
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        
        // Test with different models
        const models = [
            "gemini-2.5-flash-preview-native-audio-dialog",
            "gemini-2.0-flash-live-001",
            "gemini-live-2.5-flash-preview"
        ];
        
        for (const modelName of models) {
            console.log(`🔍 Testing model: ${modelName}`);
            
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                
                // Test basic text generation
                const result = await model.generateContent("Hello, tell me about Revolt Motors in one sentence.");
                const response = result.response;
                const text = response.text();
                
                console.log(`✅ ${modelName} - Working`);
                console.log(`   Response: ${text}\n`);
                
                // If this model works, we can use it
                if (modelName === "gemini-2.5-flash-preview-native-audio-dialog") {
                    console.log('🎯 Recommended model for production: gemini-2.5-flash-preview-native-audio-dialog');
                }
                
            } catch (error) {
                console.log(`❌ ${modelName} - Error: ${error.message}`);
                
                if (error.message.includes('rate limit') || error.message.includes('quota')) {
                    console.log('   💡 This model may have rate limits. Consider using a different model for development.');
                }
                
                console.log('');
            }
        }
        
        console.log('🎉 Setup test completed!');
        console.log('\n📋 Next steps:');
        console.log('1. Start the server: npm start');
        console.log('2. Open http://localhost:3000 in your browser');
        console.log('3. Allow microphone permissions');
        console.log('4. Test voice chat functionality');
        
    } catch (error) {
        console.error('❌ Failed to initialize Gemini AI:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('1. Check your API key is correct');
        console.log('2. Verify you have access to Gemini Live API');
        console.log('3. Check your internet connection');
        console.log('4. Visit https://aistudio.google.com/ to verify your account');
    }
}

// Run the test
testGeminiConnection();
