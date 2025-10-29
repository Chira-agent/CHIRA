#!/bin/bash

# Chiraa AI Agent - Vercel Deployment Script

echo "🚀 Starting Vercel Deployment Process..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null
then
    echo "❌ Vercel CLI is not installed."
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

echo "✅ Vercel CLI is ready"
echo ""

# Login to Vercel
echo "🔐 Logging into Vercel..."
vercel login

echo ""
echo "📋 Please set the following environment variables in Vercel:"
echo "   - DEEPSEEK_API_KEY"
echo "   - ELEVENLABS_API_KEY"
echo ""

read -p "Press Enter after you've added the environment variables in Vercel dashboard..."

# Deploy to Vercel
echo ""
echo "🚀 Deploying to Vercel..."
vercel --prod

echo ""
echo "✅ Deployment Complete!"
echo "🌐 Your site is now live!"
echo ""
echo "📝 Next steps:"
echo "   1. Test all features on the live site"
echo "   2. Configure custom domain (optional)"
echo "   3. Monitor analytics in Vercel dashboard"
echo ""
