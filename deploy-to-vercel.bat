@echo off
echo ===================================
echo Portfolio Deployment to Vercel
echo ===================================
echo.

echo Checking if Vercel CLI is installed...
call npx vercel --version > nul 2>&1
if %errorlevel% neq 0 (
  echo Installing Vercel CLI...
  call npm install -g vercel
) else (
  echo Vercel CLI is already installed.
)

echo.
echo You have two options for deployment:
echo 1. Deploy via Vercel CLI
echo 2. Deploy via Vercel UI (web interface)
echo.

set /p choice="Enter your choice (1 or 2): "

if "%choice%"=="1" (
  echo.
  echo Deploying via Vercel CLI...
  echo This will guide you through the deployment process.
  echo.
  call npx vercel
  
  echo.
  echo If you want to deploy to production, run:
  echo npx vercel --prod
) else (
  echo.
  echo To deploy via Vercel UI:
  echo 1. Go to https://vercel.com/new
  echo 2. Import your Git repository
  echo 3. Configure your project settings:
  echo    - Framework Preset: Vite
  echo    - Build Command: npm run build
  echo    - Output Directory: dist
  echo 4. Click "Deploy"
  echo.
  echo For more detailed instructions, please refer to DEPLOYMENT.md
)

echo.
echo Script completed.
pause
