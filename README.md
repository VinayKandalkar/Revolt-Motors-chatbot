# Revolt Motors AI Voice Assistant

A real-time conversational voice interface using the Gemini Live API, replicating the functionality of the existing Revolt Motors chatbot.

## 🚀 Features

- **Real-time Voice Chat**: Natural conversation flow with the AI assistant
- **Interruption Support**: Users can interrupt AI responses mid-sentence
- **Low Latency**: Fast response times (1-2 seconds target)
- **Multi-language Support**: Built-in support for various languages
- **Clean Modern UI**: Responsive design with smooth animations
- **Text Fallback**: Text-based chat as an alternative to voice
- **WebSocket Communication**: Real-time bidirectional communication
- **Server-to-Server Architecture**: Optimized for Gemini Live API

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: Vanilla JavaScript + HTML5 + CSS3
- **Real-time Communication**: Socket.IO
- **AI API**: Google Gemini Live API
- **Audio Processing**: Web Audio API + MediaRecorder
- **Styling**: Modern CSS with Flexbox/Grid

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key from [AI Studio](https://aistudio.google.com/)
- Modern web browser with microphone support

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd revolt-ai-clone
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example configuration file and add your API key:

```bash
cp config.env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
NODE_ENV=development
```

### 4. Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key to your `.env` file

**Important**: For production, use the native audio dialog model:
- `gemini-2.5-flash-preview-native-audio-dialog`

For development/testing (to avoid rate limits):
- `gemini-2.0-flash-live-001`
- `gemini-live-2.5-flash-preview`

### 5. Start the Application

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🎯 Usage

### Voice Chat

1. **Start Voice Recording**: Click the microphone button or press Space
2. **Speak Your Question**: Ask about Revolt Motors, electric vehicles, etc.
3. **Stop Recording**: Click the microphone button again or press Escape
4. **Listen to Response**: The AI will respond with relevant information
5. **Interrupt if Needed**: You can interrupt the AI at any time by starting a new recording

### Text Chat

1. **Type Your Message**: Use the text input field
2. **Send**: Press Enter or click the send button
3. **Get Response**: The AI responds with text

### Keyboard Shortcuts

- **Space**: Toggle voice recording (when not typing)
- **Enter**: Send text message
- **Escape**: Stop voice recording

## 🔧 Configuration

### Model Selection

In `server.js`, you can modify the model configuration:

```javascript
const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash-preview-native-audio-dialog" // Production
    // model: "gemini-2.0-flash-live-001" // Development
});
```

### System Instructions

Customize the AI's behavior by modifying the `SYSTEM_INSTRUCTIONS` in `server.js`:

```javascript
const SYSTEM_INSTRUCTIONS = `You are a helpful AI assistant for Revolt Motors...`;
```

### Audio Settings

Adjust audio quality in `public/app.js`:

```javascript
audio: {
    echoCancellation: true,
    noiseSuppression: true,
    sampleRate: 44100
}
```

## 📁 Project Structure

```
revolt-ai-clone/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styles
│   └── app.js            # Frontend JavaScript
├── server.js              # Express server + WebSocket
├── package.json           # Dependencies
├── config.env.example     # Environment configuration
└── README.md             # This file
```

## 🌐 API Endpoints

- `GET /` - Main application
- `GET /api/health` - Health check
- `POST /api/chat` - REST API for chat (fallback)
- WebSocket events:
  - `initialize` - Initialize AI conversation
  - `audioInput` - Send audio data
  - `textInput` - Send text data
  - `aiResponse` - Receive AI response

## 🔒 Security Considerations

- API keys are stored in environment variables
- CORS is enabled for development (restrict in production)
- Input validation and sanitization
- Rate limiting considerations for API usage

## 🚨 Troubleshooting

### Common Issues

1. **Microphone Permission Denied**
   - Check browser permissions
   - Ensure HTTPS in production (required for microphone access)

2. **API Key Errors**
   - Verify your API key is correct
   - Check API quota and rate limits
   - Ensure the model name is correct

3. **Audio Recording Issues**
   - Check browser compatibility
   - Verify microphone is working
   - Try refreshing the page

4. **Connection Errors**
   - Check if the server is running
   - Verify WebSocket connection
   - Check browser console for errors

### Debug Mode

Enable debug logging by setting:

```env
NODE_ENV=development
DEBUG=socket.io:*
```

## 📱 Browser Compatibility

- Chrome 66+
- Firefox 60+
- Safari 11.1+
- Edge 79+

## 🧪 Testing

### Manual Testing

1. Test voice recording and playback
2. Verify interruption functionality
3. Check response latency
4. Test with different languages
5. Verify error handling

### Automated Testing

```bash
# Run tests (if implemented)
npm test

# Run linting
npm run lint
```

## 📈 Performance Optimization

- Audio compression (WebM/Opus)
- Efficient WebSocket communication
- Optimized audio processing
- Minimal DOM manipulation

## 🔄 Deployment

### Local Development

```bash
npm run dev
```

### Production Deployment

1. Set `NODE_ENV=production`
2. Use a process manager (PM2, Forever)
3. Set up reverse proxy (Nginx)
4. Configure SSL certificates
5. Set up monitoring and logging

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📞 Support

For issues and questions:

1. Check the troubleshooting section
2. Review browser console logs
3. Check server logs
4. Verify API key and configuration

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Google Gemini Live API
- Revolt Motors for inspiration
- Socket.IO for real-time communication
- Modern web standards and APIs

## 🔄 Updates

Stay updated with the latest changes:

```bash
git pull origin main
npm install
npm start
```

---

**Note**: This application is designed to replicate the functionality of the Revolt Motors chatbot. Ensure compliance with all applicable terms of service and API usage policies.
