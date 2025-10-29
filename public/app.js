// ===== VIDEO CHARACTER DISPLAY =====
function init3DCharacter() {
    const video = document.getElementById('character-video');
    
    // Force video to load and play
    video.load();
    
    // Multiple attempts to ensure autoplay
    const playVideo = () => {
        const playPromise = video.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('Video autoplay started successfully');
                    video.style.boxShadow = '0 0 40px rgba(0, 255, 255, 0.6), inset 0 0 40px rgba(0, 255, 255, 0.2)';
                })
                .catch(error => {
                    console.log('Video autoplay prevented, will try on user interaction:', error);
                    // Fallback: play on any user interaction
                    const playOnInteraction = () => {
                        video.play();
                        document.removeEventListener('click', playOnInteraction);
                        document.removeEventListener('touchstart', playOnInteraction);
                    };
                    document.addEventListener('click', playOnInteraction);
                    document.addEventListener('touchstart', playOnInteraction);
                });
        }
    };
    
    // Try to play when video is ready
    video.addEventListener('loadeddata', playVideo);
    video.addEventListener('canplay', playVideo);
    
    // Also try immediately in case video is already loaded
    if (video.readyState >= 3) {
        playVideo();
    }
    
    // Add glow effect when video is playing
    video.addEventListener('play', () => {
        video.style.boxShadow = '0 0 40px rgba(0, 255, 255, 0.6), inset 0 0 40px rgba(0, 255, 255, 0.2)';
    });
    
    // Make video container clickable as fallback
    const container = document.getElementById('character-container');
    container.style.cursor = 'pointer';
    container.addEventListener('click', () => {
        if (video.paused) {
            video.play();
        }
    });
}

// ===== X402 TOKEN LIVE TRACKER =====
const X402_CONTRACT = '0x';
let transactionHistory = [];
const MAX_TX_DISPLAY = 10;

// Fetch live token data
async function fetchTokenData() {
    try {
        // Simulate API call - Replace with actual X402Scan API
        const mockData = generateMockTokenData();
        updateTokenDisplay(mockData);
        updateX402ScanTracker();
        updateLastUpdateTime();
        
    } catch (error) {
        console.error('Error fetching token data:', error);
    }
}

// Update X402Scan tracker
function updateX402ScanTracker() {
    // Update scanner stats
    const totalTxs = Math.floor(Math.random() * 100000) + 50000;
    const lastBlock = Math.floor(Math.random() * 1000000) + 5000000;
    
    document.getElementById('totalTxs').textContent = formatNumber(totalTxs);
    document.getElementById('lastBlock').textContent = lastBlock.toLocaleString();
    
    // Generate new transaction
    if (Math.random() > 0.3) { // 70% chance to add new transaction
        addNewTransaction();
    }
}

// Generate and add new transaction
function addNewTransaction() {
    const types = ['buy', 'sell'];
    const type = types[Math.floor(Math.random() * types.length)];
    const amount = (Math.random() * 10).toFixed(4);
    const hash = generateTxHash();
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    
    const tx = {
        hash: hash,
        type: type,
        amount: amount,
        time: timeStr
    };
    
    transactionHistory.unshift(tx);
    
    if (transactionHistory.length > MAX_TX_DISPLAY) {
        transactionHistory.pop();
    }
    
    displayTransactions();
}

// Generate random transaction hash
function generateTxHash() {
    const chars = '0123456789abcdef';
    let hash = '0x';
    for (let i = 0; i < 64; i++) {
        hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
}

// Display transactions in the list
function displayTransactions() {
    const txList = document.getElementById('txList');
    txList.innerHTML = '';
    
    if (transactionHistory.length === 0) {
        txList.innerHTML = '<div class="tx-item"><span class="tx-hash">No transactions yet...</span></div>';
        return;
    }
    
    transactionHistory.forEach(tx => {
        const txItem = document.createElement('div');
        txItem.className = 'tx-item';
        
        txItem.innerHTML = `
            <span class="tx-hash">${tx.hash.substring(0, 10)}...${tx.hash.substring(tx.hash.length - 8)}</span>
            <span class="tx-type ${tx.type}">${tx.type}</span>
            <span class="tx-amount">${tx.amount} X402</span>
            <span class="tx-time">${tx.time}</span>
        `;
        
        txList.appendChild(txItem);
    });
}

// Generate mock token data (replace with real API)
function generateMockTokenData() {
    const basePrice = 0.00000123;
    const priceVariation = (Math.random() - 0.5) * 0.0000001;
    const price = basePrice + priceVariation;
    const change24h = (Math.random() - 0.3) * 50; // -30% to +20%
    
    return {
        price: price,
        priceChange24h: change24h,
        marketCap: price * 1000000000,
        volume24h: Math.random() * 500000,
        liquidity: Math.random() * 200000,
        high24h: price * (1 + Math.random() * 0.1),
        low24h: price * (1 - Math.random() * 0.1),
        holders: Math.floor(Math.random() * 5000) + 1000
    };
}

// Update token display with live data
function updateTokenDisplay(data) {
    // Price
    const priceElement = document.getElementById('tokenPrice');
    priceElement.textContent = `$${data.price.toFixed(8)}`;
    
    // Price change
    const changeElement = document.getElementById('priceChange');
    const changeText = data.priceChange24h >= 0 ? `+${data.priceChange24h.toFixed(2)}%` : `${data.priceChange24h.toFixed(2)}%`;
    changeElement.textContent = changeText;
    changeElement.className = 'stat-change ' + (data.priceChange24h >= 0 ? 'positive' : 'negative');
    
    // Animate price change
    gsap.from(priceElement, {
        scale: 1.1,
        duration: 0.3,
        ease: 'power2.out'
    });
    
    // Market Cap
    document.getElementById('marketCap').textContent = `$${formatNumber(data.marketCap)}`;
    
    // Volume
    document.getElementById('volume24h').textContent = `$${formatNumber(data.volume24h)}`;
    
    // Liquidity
    document.getElementById('liquidity').textContent = `$${formatNumber(data.liquidity)}`;
    
    // 24h High/Low
    document.getElementById('high24h').textContent = `$${data.high24h.toFixed(8)}`;
    document.getElementById('low24h').textContent = `$${data.low24h.toFixed(8)}`;
    
    // Holders
    document.getElementById('holders').textContent = formatNumber(data.holders);
}



// Format large numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K';
    }
    return num.toFixed(2);
}

// Update last update time
function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    document.getElementById('lastUpdate').textContent = timeString;
}

// Start live updates
function startLiveTracking() {
    // Initial fetch
    fetchTokenData();
    
    // Update every 5 seconds
    setInterval(fetchTokenData, 5000);
}

// Copy contract function
function copyContract() {
    const contractAddress = X402_CONTRACT;
    navigator.clipboard.writeText(contractAddress).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '✅';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
        addTerminalOutput('Contract address copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        addTerminalOutput('Failed to copy contract address');
    });
}

function updateContractDisplay() {
    const contractElement = document.getElementById('contractAddress');
    if (contractElement) {
        contractElement.textContent = `${X402_CONTRACT.substring(0, 6)}...${X402_CONTRACT.substring(X402_CONTRACT.length - 4)}`;
    }
}

// ===== WEB3 WALLET CONNECTION =====
let web3;
let userAccount;

async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            showLoading();
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            userAccount = accounts[0];
            web3 = new Web3(window.ethereum);
            
            updateWalletUI(true);
            addTerminalOutput(`Wallet connected: ${userAccount.substring(0, 6)}...${userAccount.substring(38)}`);
            hideLoading();
        } catch (error) {
            console.error('Error connecting wallet:', error);
            addTerminalOutput('Error: Failed to connect wallet');
            hideLoading();
        }
    } else {
        addTerminalOutput('Error: Please install MetaMask wallet');
    }
}

function disconnectWallet() {
    userAccount = null;
    web3 = null;
    updateWalletUI(false);
    addTerminalOutput('Wallet disconnected');
}

function updateWalletUI(connected) {
    const connectBtn = document.getElementById('connectWallet');
    const walletInfo = document.getElementById('walletInfo');
    const walletAddress = document.getElementById('walletAddress');
    
    if (connected) {
        connectBtn.classList.add('hidden');
        walletInfo.classList.remove('hidden');
        walletAddress.textContent = `${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
    } else {
        connectBtn.classList.remove('hidden');
        walletInfo.classList.add('hidden');
        walletAddress.textContent = '';
    }
}

// ===== TERMINAL AGENT =====
let conversationHistory = [];

async function sendMessage() {
    const input = document.getElementById('terminal-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to terminal
    addTerminalOutput(`You: ${message}`, 'user');
    input.value = '';
    
    // Show loading
    showLoading();
    
    try {
        // Send to DeepSeek API
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            const aiResponse = data.response;
            
            // Add to conversation history
            conversationHistory.push(
                { role: 'user', content: message },
                { role: 'assistant', content: aiResponse }
            );
            
            // Add AI response to terminal
            addTerminalOutput(`AI: ${aiResponse}`, 'ai');
            
            // Generate voice response
            await generateVoice(aiResponse);
        } else {
            addTerminalOutput(`Error: ${data.error}`, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        addTerminalOutput('Error: Failed to get response', 'error');
    } finally {
        hideLoading();
    }
}

async function generateVoice(text) {
    try {
        const response = await fetch('/api/voice', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const audioUrl = URL.createObjectURL(blob);
            const audioPlayer = document.getElementById('audio-player');
            audioPlayer.src = audioUrl;
            audioPlayer.play();
        }
    } catch (error) {
        console.error('Error generating voice:', error);
    }
}

function addTerminalOutput(text, type = 'system') {
    const output = document.getElementById('terminal-output');
    const line = document.createElement('div');
    line.className = `output-line ${type}`;
    
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = type === 'user' ? '>' : '$';
    
    const textSpan = document.createElement('span');
    textSpan.className = 'text';
    textSpan.textContent = text;
    
    line.appendChild(prompt);
    line.appendChild(textSpan);
    output.appendChild(line);
    
    // Scroll to bottom
    output.scrollTop = output.scrollHeight;
    
    // Animate text
    gsap.from(line, {
        opacity: 0,
        x: -20,
        duration: 0.3,
        ease: 'power2.out'
    });
}

function showLoading() {
    document.getElementById('loading').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading').classList.add('hidden');
}

// ===== GSAP ANIMATIONS =====
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero text animation
    gsap.from('.glitch-text', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    // Feature cards animation
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'power3.out'
        });
    });
    
    // Terminal animation
    gsap.from('.terminal-wrapper', {
        scrollTrigger: {
            trigger: '.terminal-wrapper',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'back.out(1.7)'
    });
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize video character
    init3DCharacter();
    
    // Initialize animations
    initAnimations();
    
    // Start live tracking
    startLiveTracking();
    
    // Update contract display
    updateContractDisplay();
    
    // Initialize X402Scan with some initial transactions
    for (let i = 0; i < 5; i++) {
        addNewTransaction();
    }
    
    // Wallet connection
    document.getElementById('connectWallet').addEventListener('click', connectWallet);
    document.getElementById('disconnectWallet').addEventListener('click', disconnectWallet);
    
    // Terminal input
    document.getElementById('send-btn').addEventListener('click', sendMessage);
    document.getElementById('terminal-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Check if wallet is already connected
    if (typeof window.ethereum !== 'undefined') {
        window.ethereum.request({ method: 'eth_accounts' })
            .then(accounts => {
                if (accounts.length > 0) {
                    userAccount = accounts[0];
                    web3 = new Web3(window.ethereum);
                    updateWalletUI(true);
                }
            });
    }
});
