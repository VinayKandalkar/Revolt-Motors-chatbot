const readline = require('readline');

class DemoSimulator {
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        
        this.conversationHistory = [];
        this.isDemoMode = true;
    }

    async start() {
        console.clear();
        console.log('🎤 Revolt Motors AI Voice Assistant - Demo Mode');
        console.log('================================================');
        console.log('');
        console.log('This demo simulates the voice chat functionality.');
        console.log('In the actual application, you would:');
        console.log('1. Click the microphone button to start recording');
        console.log('2. Speak your question about Revolt Motors');
        console.log('3. Click again to stop recording');
        console.log('4. Hear the AI response');
        console.log('5. Interrupt at any time by starting a new recording');
        console.log('');
        console.log('💡 Demo Features:');
        console.log('• Natural conversation flow');
        console.log('• Interruption handling');
        console.log('• Low latency responses');
        console.log('• Multi-language support');
        console.log('• Revolt Motors specific knowledge');
        console.log('');
        
        await this.showDemoConversation();
        
        console.log('');
        console.log('🎉 Demo completed!');
        console.log('');
        console.log('To try the real application:');
        console.log('1. Set up your Gemini API key');
        console.log('2. Run: npm start');
        console.log('3. Open http://localhost:3000');
        console.log('4. Allow microphone permissions');
        console.log('5. Start voice chatting!');
        
        this.rl.close();
    }

    async showDemoConversation() {
        const demoScript = [
            {
                user: "Hello, can you tell me about Revolt Motors?",
                ai: "Hello! I'd be happy to tell you about Revolt Motors. We are India's first AI-enabled electric motorcycle manufacturer, founded in 2018. We're revolutionizing urban mobility with our range of electric vehicles that combine cutting-edge technology with sustainable transportation solutions.",
                delay: 2000
            },
            {
                user: "What models do you offer?",
                ai: "We offer several exciting models! Our flagship is the RV400, India's first AI-enabled electric motorcycle with a range of up to 150 km on a single charge. We also have the RV300, a more affordable option, and the RV1 electric scooter. Each model features our proprietary AI technology for enhanced performance and user experience.",
                delay: 2500
            },
            {
                user: "Wait, what's the price of the RV400?",
                ai: "The RV400 is priced at ₹1.25 lakhs (ex-showroom). It comes with a 3.24 kWh battery pack, can reach speeds of up to 85 km/h, and includes features like geofencing, anti-theft system, and our AI-powered mobile app for monitoring and control.",
                delay: 2000
            },
            {
                user: "That sounds expensive. Do you have financing options?",
                ai: "Absolutely! We understand that electric vehicles are an investment. We offer various financing options including EMI plans starting from ₹4,999 per month. We also have partnerships with major banks and NBFCs to provide competitive interest rates. Additionally, there are government subsidies available for electric vehicles that can reduce the overall cost significantly.",
                delay: 3000
            },
            {
                user: "What about charging? How long does it take?",
                ai: "Great question! The RV400 can be charged from 0-100% in about 4-5 hours using a standard 15A socket. We also provide a fast charger that can charge up to 80% in just 2 hours. Plus, we're building a network of charging stations across major cities. You can also use any standard electric vehicle charging infrastructure.",
                delay: 2800
            },
            {
                user: "Are there service centers near me?",
                ai: "We have a growing network of service centers across India. Currently, we have presence in major cities including Delhi, Mumbai, Bangalore, Chennai, Hyderabad, and Pune. We also offer doorstep service for routine maintenance. You can check our website or app to find the nearest service center to your location.",
                delay: 2500
            }
        ];

        console.log('🗣️  Starting Demo Conversation...');
        console.log('');

        for (let i = 0; i < demoScript.length; i++) {
            const { user, ai, delay } = demoScript[i];
            
            // Simulate user input
            console.log(`👤 User: ${user}`);
            await this.sleep(1000);
            
            // Simulate AI thinking
            console.log('🤔 AI is thinking...');
            await this.sleep(delay);
            
            // Show AI response
            console.log(`🤖 AI: ${ai}`);
            console.log('');
            
            // Add to conversation history
            this.conversationHistory.push({ user, ai, timestamp: new Date() });
            
            // Simulate interruption scenario
            if (i === 2) {
                console.log('💡 Demo: This demonstrates how users can interrupt the AI mid-response!');
                console.log('   In the real app, you could start recording again to ask a new question.');
                console.log('');
            }
            
            await this.sleep(1500);
        }
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Run the demo
const demo = new DemoSimulator();
demo.start().catch(console.error);
