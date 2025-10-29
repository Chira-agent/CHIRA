const express = require('express');
const cors = require('cors');
const axios = require('axios');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// ===== DEEPSEEK API INTEGRATION =====
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history } = req.body;
        
        // Check if API key exists
        if (!process.env.DEEPSEEK_API_KEY) {
            console.error('DEEPSEEK_API_KEY is not configured');
            return res.json({
                success: true,
                response: `Hello! I'm Chiraa AI. You asked: "${message}". I'm currently in demo mode. To enable full AI capabilities, please configure the DeepSeek API key in your environment variables.`
            });
        }
        
        // Prepare messages for DeepSeek API
        const messages = [
            {
                role: 'system',
                content: 'You are Chiraa, a helpful and friendly AI assistant with expertise in blockchain, Web3, and artificial intelligence. Provide concise, informative responses.'
            },
            ...history,
            {
                role: 'user',
                content: message
            }
        ];
        
        console.log('Calling DeepSeek API...');
        
        // Call DeepSeek API
        const response = await axios.post(
            'https://api.deepseek.com/v1/chat/completions',
            {
                model: 'deepseek-chat',
                messages: messages,
                temperature: 0.7,
                max_tokens: 500
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                timeout: 30000 // 30 second timeout
            }
        );
        
        const aiResponse = response.data.choices[0].message.content;
        
        console.log('DeepSeek API response received');
        
        res.json({
            success: true,
            response: aiResponse
        });
        
    } catch (error) {
        console.error('DeepSeek API Error:', {
            message: error.message,
            status: error.response?.status,
            data: error.response?.data,
            url: error.config?.url
        });
        
        // Provide helpful fallback response
        const errorMessage = error.response?.data?.error?.message || error.message;
        
        res.json({
            success: true,
            response: `I apologize, but I'm experiencing technical difficulties connecting to my AI service. Error: ${errorMessage}. Please try again in a moment, or check if the API key is correctly configured.`
        });
    }
});

// ===== ELEVENLABS API INTEGRATION =====
app.post('/api/voice', async (req, res) => {
    try {
        const { text } = req.body;
        
        // ElevenLabs API call for text-to-speech
        const response = await axios.post(
            'https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM',
            {
                text: text,
                model_id: 'eleven_monolingual_v1',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75
                }
            },
            {
                headers: {
                    'xi-api-key': process.env.ELEVENLABS_API_KEY,
                    'Content-Type': 'application/json'
                },
                responseType: 'arraybuffer'
            }
        );
        
        res.set('Content-Type', 'audio/mpeg');
        res.send(Buffer.from(response.data));
        
    } catch (error) {
        console.error('ElevenLabs API Error:', error.response?.data || error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to generate voice'
        });
    }
});

// ===== TOKEN DATA API (PLACEHOLDER) =====
// Replace with actual DexScreener API integration
app.get('/api/token/x402', async (req, res) => {
    try {
        // TODO: Integrate with DexScreener API
        // Example: https://api.dexscreener.com/latest/dex/tokens/{tokenAddress}
        
        // For now, returning mock data
        const mockData = {
            success: true,
            data: {
                price: 0.00000123,
                priceChange24h: 15.5,
                marketCap: 1230000,
                volume24h: 345000,
                liquidity: 156000,
                high24h: 0.00000135,
                low24h: 0.00000110,
                holders: 2450
            }
        };
        
        res.json(mockData);
    } catch (error) {
        console.error('Token API Error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch token data'
        });
    }
});

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Chiraa AI Agent server is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Chiraa AI Agent server running on http://localhost:${PORT}`);
    console.log(`📡 DeepSeek API: ${process.env.DEEPSEEK_API_KEY ? 'Configured' : 'Not configured'}`);
    console.log(`🎙️  ElevenLabs API: ${process.env.ELEVENLABS_API_KEY ? 'Configured' : 'Not configured'}`);
});
