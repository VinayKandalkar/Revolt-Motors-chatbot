class VoiceChatApp {
    constructor() {
        this.socket = null;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.isRecording = false;
        this.isListening = false;
        this.stream = null;
        
        this.initializeElements();
        this.initializeSocket();
        this.bindEvents();
        this.checkMicrophonePermission();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.textInput = document.getElementById('textInput');
        this.sendButton = document.getElementById('sendButton');
        this.voiceButton = document.getElementById('voiceButton');
        this.voiceStatus = document.getElementById('voiceStatus');
        this.connectionStatus = document.getElementById('connectionStatus');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.errorModal = document.getElementById('errorModal');
        this.errorMessage = document.getElementById('errorMessage');
        this.closeModal = document.getElementById('closeModal');
    }

    initializeSocket() {
        this.socket = io();
        
        this.socket.on('connect', () => {
            console.log('Connected to server');
            this.updateConnectionStatus('connected');
            this.socket.emit('initialize');
        });

        this.socket.on('initialized', (data) => {
            console.log('AI Assistant initialized:', data);
            this.hideLoading();
        });

        this.socket.on('aiResponse', (data) => {
            console.log('AI Response:', data);
            this.addMessage(data.text, 'ai');
        });

        this.socket.on('error', (data) => {
            console.error('Socket error:', data);
            this.showError(data.message);
        });

        this.socket.on('disconnect', () => {
            console.log('Disconnected from server');
            this.updateConnectionStatus('error');
        });
    }

    bindEvents() {
        // Text input events
        this.textInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendTextMessage();
            }
        });

        this.sendButton.addEventListener('click', () => {
            this.sendTextMessage();
        });

        // Voice button events
        this.voiceButton.addEventListener('click', () => {
            if (this.isRecording) {
                this.stopRecording();
            } else {
                this.startRecording();
            }
        });

        // Modal events
        this.closeModal.addEventListener('click', () => {
            this.hideError();
        });

        // Close modal when clicking outside
        this.errorModal.addEventListener('click', (e) => {
            if (e.target === this.errorModal) {
                this.hideError();
            }
        });
    }

    async checkMicrophonePermission() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach(track => track.stop());
            this.voiceStatus.textContent = 'Click to start voice chat';
        } catch (error) {
            console.error('Microphone permission denied:', error);
            this.voiceStatus.textContent = 'Microphone access required';
            this.voiceButton.disabled = true;
        }
    }

    async startRecording() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    sampleRate: 44100
                }
            });

            this.mediaRecorder = new MediaRecorder(this.stream, {
                mimeType: 'audio/webm;codecs=opus'
            });

            this.audioChunks = [];
            this.isRecording = true;

            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.audioChunks.push(event.data);
                }
            };

            this.mediaRecorder.onstop = () => {
                this.processAudio();
            };

            this.mediaRecorder.start(100); // Collect data every 100ms
            this.voiceButton.classList.add('recording');
            this.voiceStatus.textContent = 'Recording... Click to stop';
            
            // Add user message indicator
            this.addMessage('🎤 Recording...', 'user');

        } catch (error) {
            console.error('Error starting recording:', error);
            this.showError('Failed to start recording. Please check microphone permissions.');
        }
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
            this.voiceButton.classList.remove('recording');
            this.voiceStatus.textContent = 'Processing audio...';
            
            // Stop all tracks
            if (this.stream) {
                this.stream.getTracks().forEach(track => track.stop());
                this.stream = null;
            }
        }
    }

    async processAudio() {
        try {
            const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });
            const arrayBuffer = await audioBlob.arrayBuffer();
            const base64Audio = this.arrayBufferToBase64(arrayBuffer);

            // Send audio to server via WebSocket
            this.socket.emit('audioInput', base64Audio);
            
            this.voiceStatus.textContent = 'Click to start voice chat';
            
        } catch (error) {
            console.error('Error processing audio:', error);
            this.showError('Failed to process audio. Please try again.');
            this.voiceStatus.textContent = 'Click to start voice chat';
        }
    }

    arrayBufferToBase64(buffer) {
        let binary = '';
        const bytes = new Uint8Array(buffer);
        const len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }

    sendTextMessage() {
        const text = this.textInput.value.trim();
        if (!text) return;

        // Add user message to chat
        this.addMessage(text, 'user');
        
        // Send text to server via WebSocket
        this.socket.emit('textInput', { text: text });
        
        // Clear input
        this.textInput.value = '';
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        if (sender === 'user') {
            avatar.innerHTML = '<i class="fas fa-user"></i>';
        } else {
            avatar.innerHTML = '<i class="fas fa-robot"></i>';
        }
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `<p>${text}</p>`;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        // Remove recording message if it exists
        if (text === '🎤 Recording...') {
            setTimeout(() => {
                messageDiv.remove();
            }, 1000);
        }
    }

    updateConnectionStatus(status) {
        const statusDot = this.connectionStatus.querySelector('.status-dot');
        const statusText = this.connectionStatus.querySelector('.status-text');
        
        statusDot.className = 'status-dot';
        statusDot.classList.add(status);
        
        switch (status) {
            case 'connected':
                statusText.textContent = 'Connected';
                break;
            case 'error':
                statusText.textContent = 'Connection Error';
                break;
            default:
                statusText.textContent = 'Connecting...';
        }
    }

    showLoading() {
        this.loadingOverlay.style.display = 'flex';
    }

    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorModal.classList.add('show');
    }

    hideError() {
        this.errorModal.classList.remove('show');
    }

    // Utility method to simulate voice input for testing
    simulateVoiceInput() {
        this.addMessage('Hello, can you tell me about Revolt Motors electric vehicles?', 'user');
        setTimeout(() => {
            this.addMessage('Of course! Revolt Motors is a leading electric vehicle manufacturer in India. We offer a range of electric motorcycles and scooters designed for urban mobility. Our flagship model, the RV400, is India\'s first AI-enabled electric motorcycle with a range of up to 150 km on a single charge. We also have the RV300 and various other models. What specific information would you like to know?', 'ai');
        }, 1000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new VoiceChatApp();
    
    // Expose app instance globally for debugging
    window.voiceChatApp = app;
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Space bar to toggle voice recording (when not typing)
        if (e.code === 'Space' && e.target !== app.textInput) {
            e.preventDefault();
            if (app.isRecording) {
                app.stopRecording();
            } else {
                app.startRecording();
            }
        }
        
        // Escape to stop recording
        if (e.code === 'Escape' && app.isRecording) {
            app.stopRecording();
        }
    });
    
    // Add some helpful console messages
    console.log('🎤 Revolt Motors AI Voice Assistant initialized');
    console.log('💡 Tips:');
    console.log('   - Click the microphone button to start voice chat');
    - Press Space to toggle voice recording
    - Press Escape to stop recording
    - Type in the text input for text-based chat
    console.log('   - The AI will only discuss Revolt Motors topics');
});
