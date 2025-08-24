const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const multer = require('multer');
const fs = require('fs-extra');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configure Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// System instructions for Revolt Motors
const SYSTEM_INSTRUCTIONS = `You are a helpful AI assistant for Revolt Motors, an electric vehicle company. 
You should only provide information about Revolt Motors, their electric vehicles, services, and related topics. 
If asked about other topics, politely redirect the conversation back to Revolt Motors. 
Be conversational, helpful, and knowledgeable about electric vehicles and Revolt Motors specifically.`;

// Store active conversations
const activeConversations = new Map();

// Configure multer for audio file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Initialize Gemini Live conversation
async function initializeConversation(socketId) {
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash-preview-native-audio-dialog" 
    });
    
    const conversation = model.startChat({
      systemInstruction: SYSTEM_INSTRUCTIONS,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    activeConversations.set(socketId, conversation);
    return conversation;
  } catch (error) {
    console.error('Error initializing conversation:', error);
    throw error;
  }
}

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Initialize conversation when user connects
  socket.on('initialize', async () => {
    try {
      await initializeConversation(socket.id);
      socket.emit('initialized', { status: 'success' });
    } catch (error) {
      socket.emit('error', { message: 'Failed to initialize conversation' });
    }
  });

  // Handle audio input
  socket.on('audioInput', async (audioData) => {
    try {
      const conversation = activeConversations.get(socket.id);
      if (!conversation) {
        socket.emit('error', { message: 'Conversation not initialized' });
        return;
      }

      // Convert base64 audio to Uint8Array
      const audioBytes = Buffer.from(audioData, 'base64');
      
      // Send audio to Gemini Live
      const result = await conversation.sendMessage({
        contents: [{
          role: "user",
          parts: [{
            inlineData: {
              mimeType: "audio/webm;codecs=opus",
              data: audioBytes
            }
          }]
        }]
      });

      const response = result.response;
      const text = response.text();
      
      // Emit the response back to the client
      socket.emit('aiResponse', { 
        text: text,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('Error processing audio:', error);
      socket.emit('error', { message: 'Failed to process audio input' });
    }
  });

  // Handle text input (fallback)
  socket.on('textInput', async (textData) => {
    try {
      const conversation = activeConversations.get(socket.id);
      if (!conversation) {
        socket.emit('error', { message: 'Conversation not initialized' });
        return;
      }

      const result = await conversation.sendMessage(textData.text);
      const response = result.response;
      const text = response.text();
      
      socket.emit('aiResponse', { 
        text: text,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('Error processing text:', error);
      socket.emit('error', { message: 'Failed to process text input' });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    activeConversations.delete(socket.id);
  });
});

// REST API endpoints
app.post('/api/chat', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash-preview-native-audio-dialog" 
    });
    
    const conversation = model.startChat({
      systemInstruction: SYSTEM_INSTRUCTIONS,
    });

    const result = await conversation.sendMessage({
      contents: [{
        role: "user",
        parts: [{
          inlineData: {
            mimeType: req.file.mimetype || "audio/webm;codecs=opus",
            data: req.file.buffer
          }
        }]
      }]
    });

    const response = result.response;
    const text = response.text();
    
    res.json({ 
      response: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error processing chat:', error);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to use the voice chat`);
});
