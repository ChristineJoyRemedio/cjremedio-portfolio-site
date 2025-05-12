@echo off
echo ===================================
echo Portfolio Deployment Helper Script
echo ===================================
echo.

echo Checking if Netlify CLI is installed...
call npx netlify --version > nul 2>&1
if %errorlevel% neq 0 (
  echo Installing Netlify CLI...
  call npm install -g netlify-cli
) else (
  echo Netlify CLI is already installed.
)

echo.
echo Building the project...
call npm run build

if %errorlevel% neq 0 (
  echo.
  echo Build failed. Please check the error messages above.
  echo You can still try deploying to Netlify using the Netlify UI by dragging and dropping your dist folder.
  echo See DEPLOYMENT.md for more information.
  goto :end
)

echo.
echo Build successful!
echo.
echo You have two options for deployment:
echo 1. Deploy via Netlify CLI
echo 2. Deploy via Netlify UI (drag and drop)
echo.

set /p choice="Enter your choice (1 or 2): "

if "%choice%"=="1" (
  echo.
  echo Deploying via Netlify CLI...
  call npx netlify deploy
  
  echo.
  echo If you want to deploy to production, run:
  echo npx netlify deploy --prod
) else (
  echo.
  echo To deploy via Netlify UI:
  echo 1. Go to https://app.netlify.com/drop
  echo 2. Drag and drop the 'dist' folder from your project
  echo.
  echo For more detailed instructions, please refer to DEPLOYMENT.md
)

:end
echo.
echo Script completed.
pause
