# NXA Website - GitHub Pages Deployment Guide

## Your Website Files

This repository contains your NXA insurance agency website:
- `index.html` - Main website (26KB)
- `styles.css` - Styling with gold/dark blue theme (23KB)
- `script.js` - Enneagram personality test + forms (32KB)
- `logo.jpg` - Your NXA logo (7KB)

## Deploy to GitHub Pages (Step-by-Step)

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `nx-a-website` (or any name)
3. Make it **Public** (required for free GitHub Pages)
4. Click **Create repository**

### Step 2: Push Your Code
Copy and run these commands in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nx-a-website.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Source", select **Deploy from a branch**
4. Select **main** branch and **/(root)** folder
5. Click **Save**

### Step 4: Wait for Deployment
- GitHub will build and deploy your site (takes 1-2 minutes)
- Your site will be live at: `https://YOUR_USERNAME.github.io/nx-a-website/`

### Step 5: Connect Your Domain (www.nx-a.org)
1. In GitHub Pages settings, under "Custom domain", enter: `www.nx-a.org`
2. Click **Save**
3. Go to your domain registrar (where you bought nx-a.org)
4. Add a **CNAME record**:
   - Name: `www`
   - Value: `YOUR_USERNAME.github.io`
5. Wait for DNS propagation (can take up to 24 hours)

## Features

- ✅ Mobile-responsive design
- ✅ Gold (#D4AF37) + Dark Blue (#1a2744) branding
- ✅ 7 insurance service cards
- ✅ Interactive Enneagram personality test (18 questions)
- ✅ Recruitment application form
- ✅ Contact form

## Need Help?

If you get stuck on any step, let me know which one and I'll guide you through it.
