# 🚀 Deployment Guide

This guide will help you deploy your TDL SMP website to various hosting platforms.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account (for GitHub Pages)
- Text editor or IDE

## 🌐 GitHub Pages (Recommended)

### Method 1: Direct Upload

1. **Create a new repository** on GitHub
   - Go to [github.com](https://github.com) and click "New repository"
   - Name it `tdlsmp-website` (or your preferred name)
   - Make it **Public** (required for free GitHub Pages)
   - **Don't** initialize with README (we already have one)

2. **Initialize Git locally**
   ```bash
   cd "TDLSMP WEBSITE"
   git init
   git add .
   git commit -m "Initial commit: TDL SMP website"
   ```

3. **Connect to GitHub**
   ```bash
   git remote add origin https://github.com/yourusername/tdlsmp-website.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Build and deployment", select **Deploy from a branch**
   - Choose **main** branch and **/ (root)** folder
   - Click **Save**

5. **Visit your site**
   - Your site will be available at: `https://yourusername.github.io/tdlsmp-website/`

### Method 2: GitHub Desktop (GUI)

1. **Download GitHub Desktop** from [desktop.github.com](https://desktop.github.com/)
2. **Sign in** to your GitHub account
3. **File → Add Local Repository** and select the "TDLSMP WEBSITE" folder
4. **Create a new repository** on GitHub
5. **Commit changes** with "Initial commit"
6. **Publish repository** to GitHub
7. **Enable GitHub Pages** as shown in Method 1

## 🔄 Automatic Updates

### Using GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./
```

## 🌍 Other Hosting Options

### Netlify (Drag & Drop)

1. Go to [netlify.com](https://netlify.com)
2. **Sign up** for a free account
3. **Drag and drop** the entire "TDLSMP WEBSITE" folder
4. Your site will be live instantly with a random URL
5. **Customize** your site name in settings

### Vercel

1. Go to [vercel.com](https://vercel.com)
2. **Import Git Repository** or upload files
3. **Connect** your GitHub account
4. **Select** your repository
5. **Deploy** - Vercel will automatically detect it's a static site

### Surge.sh

1. **Install Surge**: `npm install -g surge`
2. **Navigate** to your project folder
3. **Run**: `surge`
4. **Follow prompts** to deploy

### Firebase Hosting

1. **Install Firebase CLI**: `npm install -g firebase-tools`
2. **Initialize**: `firebase init hosting`
3. **Deploy**: `firebase deploy`

## 🛠️ Custom Domain Setup

### GitHub Pages

1. **Buy a domain** from any registrar
2. **Go to repository** → Settings → Pages
3. **Add custom domain** (e.g., `tdlsmp.com`)
4. **Add DNS records**:
   - A record: `185.199.108.153`
   - A record: `185.199.109.153`
   - A record: `185.199.110.153`
   - A record: `185.199.111.153`
   - CNAME: `www` → `yourusername.github.io`

### Netlify

1. **Go to Site settings** → Domain management
2. **Add custom domain**
3. **Update DNS** as instructed by Netlify

## 🔧 Configuration Updates

### Update URLs in HTML

After deployment, update these URLs in `index.html`:

```html
<!-- Update these with your actual URLs -->
<meta property="og:url" content="https://yourdomain.com/">
<meta property="twitter:url" content="https://yourdomain.com/">
```

### Update Discord Links

Replace placeholder Discord links:

```html
<!-- In Community section -->
<button class="btn-primary" onclick="window.open('YOUR_DISCORD_INVITE_LINK')">
    Join Discord Server
</button>
```

### Update Server IP

In the SMP Info section:

```html
<div class="info-item">
    <span class="info-label">IP Address:</span>
    <span class="info-value">your.server.ip</span>
</div>
```

## 📱 Mobile Testing

After deployment, test on mobile devices:

1. **Open your site** on mobile browser
2. **Check navigation** works properly
3. **Test store functionality**
4. **Verify responsive design**

## 🔍 SEO Optimization

### Google Search Console

1. Go to [search.google.com](https://search.google.com)
2. **Add property** with your site URL
3. **Verify ownership** using HTML meta tag or DNS
4. **Submit sitemap** (if you create one)

### Meta Tags

Your site already includes:
- Meta description
- Open Graph tags
- Twitter Card tags
- Proper title tags

## 📊 Analytics

### Google Analytics

1. **Create account** at [analytics.google.com](https://analytics.google.com)
2. **Get tracking code**
3. **Add to `<head>`** in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🚀 Performance Optimization

### Image Optimization

- Use WebP format for images
- Compress images before uploading
- Add lazy loading: `loading="lazy"`

### Caching

Your site is static, so browsers will cache automatically. For advanced caching, consider a CDN.

## 🔒 HTTPS

All recommended hosting options provide:
- Free SSL certificates
- Automatic HTTPS redirects
- Secure connections

## 📝 Maintenance

### Regular Updates

1. **Update content** regularly
2. **Check links** periodically
3. **Monitor performance**
4. **Update server info** as needed

### Backup Strategy

- **Git repository** serves as backup
- **Download files** occasionally
- **Document changes** in commit messages

## 🆘 Troubleshooting

### Common Issues

**Site not loading:**
- Check DNS propagation
- Verify GitHub Pages is enabled
- Check file names (case-sensitive)

**Styles not loading:**
- Verify CSS file path
- Check file permissions
- Clear browser cache

**JavaScript not working:**
- Check browser console for errors
- Verify file paths
- Test in different browsers

**Mobile issues:**
- Test on actual devices
- Check viewport settings
- Verify touch interactions

### Getting Help

- **Check this guide** first
- **Search GitHub issues**
- **Ask in Discord**
- **Contact hosting support**

---

## 🎉 Success!

Your TDL SMP website is now live! Share it with your community and start welcoming new players to your server.

**Next steps:**
- Customize content for your server
- Add your Discord server link
- Update server information
- Promote on social media

Good luck with your Minecraft server! 🎮
