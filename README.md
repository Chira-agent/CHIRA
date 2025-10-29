# Chiraa AI Agent - Full Stack Web3 Application

A modern full-stack AI agent website featuring:
- 🤖 **AI Integration** - Intelligent conversational agent
- 🎙️ **Voice Synthesis** - Text-to-speech for AI responses
- 🌐 **Web3 Wallet Connection** - MetaMask integration
- 🎨 **3D Character** - Three.js powered 3D character with video texture
- ⚡ **Terminal-style Interface** - Retro-futuristic command interface
- 🎬 **GSAP Animations** - Smooth scroll and text animations

## Features

### AI Agent
- Powered by MCP Server for intelligent conversations
- Maintains conversation history for context-aware responses
- Real-time chat interface with terminal styling

### Voice Synthesis
- Integration for natural voice responses
- Automatic audio playback of AI responses
- High-quality text-to-speech conversion

### Web3 Integration
- MetaMask wallet connection
- Display connected wallet address
- Easy connect/disconnect functionality

### Video Character Display
- Direct video playback in character container
- Displayed with neon glow effects
- Full-screen video with rounded borders
- Auto-play with click fallback

### $X402 Live Token Tracker
- **Real-time price tracking** with live updates every 5 seconds
- **Live price chart** with Chart.js visualization
- **Price statistics**: Current price, 24h change, market cap, volume
- **Additional metrics**: 24h high/low, total supply, holder count
- **LIVE indicator** with pulsing animation
- Animated stat cards with hover effects
- One-click copy contract address
- Direct links to DexScreener for trading charts
- Direct links to Four.meme for token info
- Last update timestamp display

### Social Media Integration
- Telegram button with icon
- Twitter/X button with icon
- Hover animations and glow effects
- Direct links to social channels

### Design
- Cyberpunk/futuristic theme
- Google Fonts (Orbitron, Space Mono, Rajdhani)
- Responsive design for all devices
- GSAP scroll-triggered animations
- Terminal-style interface
- Neon glow effects throughout

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment variables are already configured in `.env`:**
   - env.local to .env

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`


## File Structure

```
chira/
├── public/
│   ├── index.html      # Main HTML file
│   ├── app.js          # Frontend JavaScript (3D, Web3, Terminal)
│   └── styles.css      # All styling and animations
├── server.js           # Backend API server
├── package.json        # Node.js dependencies
├── .env               # (secure)
└── README.md          # This file
```

## Usage

### Connect Wallet
1. Click "Connect Wallet" in the top-right corner
2. Approve MetaMask connection
3. Your wallet address will be displayed

### Chat with AI
1. Type your message in the terminal input
2. Press Enter or click "Send"
3. AI will respond with text and voice
4. Conversation history is maintained

### 3D Character
- The 3D character automatically plays the chira texture
- Character rotates smoothly
- Particle effects create ambient atmosphere

## Technologies Used

### Frontend
- **Three.js** - 3D graphics and video textures
- **Web3.js** - Blockchain wallet integration
- **GSAP** - Advanced animations
- **Google Fonts** - Typography
- Vanilla JavaScript (ES6+)

### Backend
- **Node.js** - Runtime environment
- **Express** - Web server framework
- **Axios** - HTTP client for API calls
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## API Endpoints

### POST /api/chat
Send message to AI agent and get response
```json
{
  "message": "Your message",
  "history": []
}
```

### POST /api/voice
Generate voice from text
```json
{
  "text": "Text to convert to speech"
}
```

### GET /api/token/x402
Get live token data (placeholder - integrate with DexScreener API)
```json
{
  "success": true,
  "data": {
    "price": 0.00000123,
    "priceChange24h": 15.5,
    "marketCap": 1230000,
    "volume24h": 345000,
    "liquidity": 156000
  }
}
```

### GET /api/health
Check server status

## Customization

### Update X402 Contract Address
Edit the contract address in `public/app.js`:
```javascript
const X402_CONTRACT = 'YourActualContractAddressHere';
```

### Integrate Real Token Data
Replace mock data with actual DexScreener API in `public/app.js`:
```javascript
async function fetchTokenData() {
    try {
        // Replace with actual DexScreener API call
        const response = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${X402_CONTRACT}`);
        const data = await response.json();
        // Process and display real data
    } catch (error) {
        console.error('Error fetching token data:', error);
    }
}
```

### Modify AI Personality
Edit the system message in `server.js`:
```javascript
{
  role: 'system',
  content: 'Your custom AI personality here...'
}
```

### Adjust Colors
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #00ffff;
    --secondary-color: #ff00ff;
    /* ... */
}
```

## Browser Requirements

- Modern browser with WebGL support
- MetaMask extension (for Web3 features)
- Audio playback enabled

## Development

For development with auto-restart:
```bash
npm install -g nodemon
npm run dev
```

## Security Notes

- API keys are stored in `.env` file (not committed to git)
- Backend proxy protects API keys from client exposure
- CORS is configured for security

## License

MIT License - Feel free to use and modify!

## Support

For issues or questions, check the browser console for error messages.

---

Built with Dev ChiRa
