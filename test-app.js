const http = require('http');

class AppTester {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
        this.testResults = [];
    }

    async runTests() {
        console.log('🧪 Testing Revolt Motors AI Voice Assistant...\n');
        
        try {
            // Test 1: Check if server is running
            await this.testServerHealth();
            
            // Test 2: Check main page
            await this.testMainPage();
            
            // Test 3: Check static files
            await this.testStaticFiles();
            
            // Test 4: Check WebSocket endpoint
            await this.testWebSocketEndpoint();
            
            // Test 5: Check API endpoints
            await this.testAPIEndpoints();
            
            this.printResults();
            
        } catch (error) {
            console.error('❌ Test suite failed:', error.message);
            console.log('\n💡 Make sure the server is running: npm start');
        }
    }

    async testServerHealth() {
        try {
            const response = await this.makeRequest('/api/health');
            if (response.statusCode === 200) {
                this.addResult('✅ Server Health Check', 'PASSED');
            } else {
                this.addResult('❌ Server Health Check', 'FAILED', `Status: ${response.statusCode}`);
            }
        } catch (error) {
            this.addResult('❌ Server Health Check', 'FAILED', error.message);
        }
    }

    async testMainPage() {
        try {
            const response = await this.makeRequest('/');
            if (response.statusCode === 200 && response.body.includes('Revolt Motors AI')) {
                this.addResult('✅ Main Page', 'PASSED');
            } else {
                this.addResult('❌ Main Page', 'FAILED', 'Content not found');
            }
        } catch (error) {
            this.addResult('❌ Main Page', 'FAILED', error.message);
        }
    }

    async testStaticFiles() {
        const files = ['/styles.css', '/app.js'];
        
        for (const file of files) {
            try {
                const response = await this.makeRequest(file);
                if (response.statusCode === 200) {
                    this.addResult(`✅ Static File: ${file}`, 'PASSED');
                } else {
                    this.addResult(`❌ Static File: ${file}`, 'FAILED', `Status: ${response.statusCode}`);
                }
            } catch (error) {
                this.addResult(`❌ Static File: ${file}`, 'FAILED', error.message);
            }
        }
    }

    async testWebSocketEndpoint() {
        try {
            const response = await this.makeRequest('/socket.io/');
            if (response.statusCode === 200 || response.statusCode === 400) {
                this.addResult('✅ WebSocket Endpoint', 'PASSED');
            } else {
                this.addResult('❌ WebSocket Endpoint', 'FAILED', `Status: ${response.statusCode}`);
            }
        } catch (error) {
            this.addResult('❌ WebSocket Endpoint', 'FAILED', error.message);
        }
    }

    async testAPIEndpoints() {
        try {
            // Test POST /api/chat without audio file (should return error)
            const response = await this.makeRequest('/api/chat', 'POST');
            if (response.statusCode === 400) {
                this.addResult('✅ API Endpoint: /api/chat', 'PASSED', 'Correctly handles missing audio');
            } else {
                this.addResult('❌ API Endpoint: /api/chat', 'FAILED', `Expected 400, got ${response.statusCode}`);
            }
        } catch (error) {
            this.addResult('❌ API Endpoint: /api/chat', 'FAILED', error.message);
        }
    }

    makeRequest(path, method = 'GET', data = null) {
        return new Promise((resolve, reject) => {
            const options = {
                hostname: 'localhost',
                port: 3000,
                path: path,
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': data ? Buffer.byteLength(data) : 0
                }
            };

            const req = http.request(options, (res) => {
                let body = '';
                res.on('data', (chunk) => {
                    body += chunk;
                });
                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: body
                    });
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            if (data) {
                req.write(data);
            }
            req.end();
        });
    }

    addResult(test, status, details = '') {
        this.testResults.push({ test, status, details });
    }

    printResults() {
        console.log('📊 Test Results:');
        console.log('================');
        
        let passed = 0;
        let failed = 0;
        
        this.testResults.forEach(result => {
            if (result.status === 'PASSED') {
                passed++;
                console.log(`${result.test}`);
            } else {
                failed++;
                console.log(`${result.test} - ${result.details}`);
            }
        });
        
        console.log('\n📈 Summary:');
        console.log(`✅ Passed: ${passed}`);
        console.log(`❌ Failed: ${failed}`);
        console.log(`📊 Total: ${this.testResults.length}`);
        
        if (failed === 0) {
            console.log('\n🎉 All tests passed! The application is working correctly.');
        } else {
            console.log('\n⚠️  Some tests failed. Check the server logs for more details.');
        }
        
        console.log('\n💡 Next steps:');
        console.log('1. Set up your Gemini API key in .env file');
        console.log('2. Test voice chat functionality in the browser');
        console.log('3. Verify microphone permissions work');
        console.log('4. Test interruption functionality');
    }
}

// Run tests
const tester = new AppTester();
tester.runTests().catch(console.error);
