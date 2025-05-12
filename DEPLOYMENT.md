# Deployment Guide for CJRemedio Portfolio

This guide provides instructions for deploying your portfolio website using different platforms.

## Option 1: Netlify (Recommended)

Netlify is a popular platform for deploying static websites with a generous free tier.

### Deployment Steps:

1. **Create a Netlify Account**:
   - Sign up at [netlify.com](https://www.netlify.com/)

2. **Deploy via Netlify UI**:
   - Go to [app.netlify.com](https://app.netlify.com/)
   - Drag and drop your `dist` folder after running `npm run build` locally
   - This is a quick way to test deployment

3. **Connect to Git Repository (Recommended)**:
   - Click "New site from Git" on the Netlify dashboard
   - Connect to your GitHub/GitLab/Bitbucket account
   - Select your portfolio repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

4. **Set Up Custom Domain (Optional)**:
   - Go to "Domain settings" in your Netlify site dashboard
   - Click "Add custom domain"
   - Follow the instructions to configure your domain

### Continuous Deployment:

With Git integration, any changes pushed to your main branch will automatically trigger a new build and deployment.

## Option 2: Vercel

Vercel is another excellent platform for deploying React applications.

### Deployment Steps:

1. **Create a Vercel Account**:
   - Sign up at [vercel.com](https://vercel.com/)

2. **Install Vercel CLI (Optional)**:
   ```bash
   npm install -g vercel
   ```

3. **Deploy via Vercel UI**:
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your Git repository
   - Configure project:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click "Deploy"

4. **Set Up Custom Domain (Optional)**:
   - Go to "Settings" > "Domains" in your Vercel project
   - Add your custom domain and follow the instructions

## Option 3: GitHub Pages

GitHub Pages is a free hosting service provided by GitHub.

### Deployment Steps:

1. **Install gh-pages package**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   Add these scripts to your package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
   
   Also add a "homepage" field:
   ```json
   "homepage": "https://yourusername.github.io/CJRemedio-portfolio"
   ```

3. **Update vite.config.ts**:
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/CJRemedio-portfolio/', // Add this line
     // ... other config
   })
   ```

4. **Deploy to GitHub Pages**:
   ```bash
   npm run deploy
   ```

## Option 4: Firebase Hosting

Firebase Hosting is a fast and secure hosting service by Google.

### Deployment Steps:

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase**:
   ```bash
   firebase init
   ```
   - Select "Hosting"
   - Select or create a Firebase project
   - Set "dist" as your public directory
   - Configure as a single-page app: Yes
   - Set up automatic builds and deploys: No (for now)

4. **Deploy to Firebase**:
   ```bash
   npm run build
   firebase deploy
   ```

## Troubleshooting

If you encounter build issues:

1. **Check for TypeScript errors**:
   ```bash
   npm run type-check
   ```

2. **Try building without TypeScript checking**:
   The build script has been modified to skip TypeScript checking.

3. **Check for path issues**:
   Make sure all imports use the correct paths and extensions.

4. **Verify environment compatibility**:
   Ensure your Node.js version is compatible with your dependencies.

## Next Steps After Deployment

1. **Set up a custom domain**
2. **Configure SSL/HTTPS** (automatically handled by Netlify/Vercel)
3. **Set up analytics** to track visitors
4. **Test your site** on different devices and browsers
