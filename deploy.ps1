# Chiraa AI Agent - Vercel Deployment Script (PowerShell)

Write-Host "🚀 Starting Vercel Deployment Process..." -ForegroundColor Cyan
Write-Host ""

# Check if Vercel CLI is installed
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue

if (-not $vercelInstalled) {
    Write-Host "❌ Vercel CLI is not installed." -ForegroundColor Red
    Write-Host "📦 Installing Vercel CLI..." -ForegroundColor Yellow
    npm install -g vercel
}

Write-Host "✅ Vercel CLI is ready" -ForegroundColor Green
Write-Host ""

# Login to Vercel
Write-Host "🔐 Logging into Vercel..." -ForegroundColor Cyan
vercel login

Write-Host ""
Write-Host "📋 Environment Variables Required:" -ForegroundColor Yellow
Write-Host "   - DEEPSEEK_API_KEY" -ForegroundColor White
Write-Host "   - ELEVENLABS_API_KEY" -ForegroundColor White
Write-Host ""

# Add environment variables
$addEnv = Read-Host "Do you want to add environment variables now? (Y/N)"

if ($addEnv -eq "Y" -or $addEnv -eq "y") {
    Write-Host ""
    Write-Host "Adding environment variables..." -ForegroundColor Cyan
    
    $deepseekKey = Read-Host "Enter DEEPSEEK_API_KEY"
    vercel env add DEEPSEEK_API_KEY production
    
    $elevenlabsKey = Read-Host "Enter ELEVENLABS_API_KEY"
    vercel env add ELEVENLABS_API_KEY production
    
    Write-Host "✅ Environment variables added" -ForegroundColor Green
}

# Deploy to Vercel
Write-Host ""
Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Cyan
vercel --prod

Write-Host ""
Write-Host "✅ Deployment Complete!" -ForegroundColor Green
Write-Host "🌐 Your site is now live!" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Yellow
Write-Host "   1. Test all features on the live site" -ForegroundColor White
Write-Host "   2. Configure custom domain (optional)" -ForegroundColor White
Write-Host "   3. Monitor analytics in Vercel dashboard" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit"
