# Deployment Guide - AdVantage Media Next.js

This guide covers deploying your Next.js website to various hosting platforms.

## 🎯 Quick Start

The fastest way to deploy is with Vercel (made by the Next.js team):

```bash
npm install -g vercel
cd advantage-nextjs
vercel
```

Follow the prompts and your site will be live in minutes!

## 🔧 Platform-Specific Guides

### Vercel (Recommended) ⭐

**Why Vercel?**
- Built specifically for Next.js
- Automatic HTTPS
- Global CDN
- Zero configuration
- Automatic deployments from Git
- Free tier available

**Deploy via Web Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import your Git repository
5. Vercel auto-detects Next.js
6. Click "Deploy"

**Deploy via CLI:**
```bash
npm install -g vercel
vercel login
vercel
```

**Environment Variables:**
- No environment variables needed (analytics and form IDs are public)
- All configs are in the code

**Custom Domain:**
1. Go to Project Settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as shown

---

### Netlify

**Deploy Steps:**
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Click "Add new site" → "Import existing project"
4. Connect your Git repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

**Important:** Add this `netlify.toml` file to your project root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

Install the Next.js plugin:
```bash
npm install -D @netlify/plugin-nextjs
```

---

### AWS Amplify

**Deploy Steps:**
1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Connect your Git repository
4. Build settings (auto-detected):
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
5. Click "Save and deploy"

---

### DigitalOcean App Platform

**Deploy Steps:**
1. Go to [DigitalOcean Apps](https://cloud.digitalocean.com/apps)
2. Click "Create App"
3. Connect your repository
4. Configure:
   - Build Command: `npm run build`
   - Run Command: `npm start`
5. Select plan (Basic $5/month)
6. Launch app

---

### Railway

**Deploy Steps:**
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway auto-detects Next.js
5. Click "Deploy"

**Free tier:** $5/month credit, perfect for testing

---

### Traditional VPS (Ubuntu/Debian)

**For manual deployment on your own server:**

```bash
# On your server
sudo apt update
sudo apt install nodejs npm nginx

# Clone your repository
git clone <your-repo>
cd advantage-nextjs

# Install dependencies
npm install

# Build
npm run build

# Install PM2 for process management
npm install -g pm2

# Start app
pm2 start npm --name "advantage" -- start

# Save PM2 config
pm2 save
pm2 startup
```

**Nginx Configuration** (`/etc/nginx/sites-available/advantage`):

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/advantage /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

**SSL with Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔍 Verification Checklist

After deployment, verify:

- [ ] All pages load correctly (/, /services, /contact, /story, /resources)
- [ ] Navigation works
- [ ] Forms submit successfully
- [ ] Form redirect to calendar works
- [ ] Google Analytics fires (check Network tab for gtag.js)
- [ ] WhatsApp link works
- [ ] Email links work
- [ ] Responsive design works on mobile
- [ ] No console errors
- [ ] HTTPS is active
- [ ] Custom domain works (if applicable)

---

## 🐛 Troubleshooting

### Build Fails

**Issue:** TypeScript errors
**Solution:** Run `npm run build` locally first to catch errors

**Issue:** Missing dependencies
**Solution:** Delete `node_modules` and `package-lock.json`, then `npm install`

### Runtime Errors

**Issue:** Forms not submitting
**Solution:** Check Formspree endpoint in ContactForm.tsx

**Issue:** Analytics not tracking
**Solution:** Verify GA ID in layout.tsx

### Performance Issues

**Issue:** Slow page loads
**Solution:** 
- Enable caching headers
- Use CDN (Vercel/Netlify do this automatically)
- Optimize images with next/image

---

## 📊 Monitoring

### Google Analytics
- Dashboard: [analytics.google.com](https://analytics.google.com)
- Property ID: G-NNK8S5N276

### Formspree
- Dashboard: [formspree.io](https://formspree.io)
- View form submissions and configure notifications

### Platform Monitoring
- **Vercel**: Analytics tab shows performance metrics
- **Netlify**: Analytics addon available
- **Others**: Use Google PageSpeed Insights

---

## 🔄 Continuous Deployment

### Auto-deploy on Git push (Recommended)

All major platforms support automatic deployments:

1. **Connect GitHub repository** in platform dashboard
2. **Choose branch** (usually `main` or `master`)
3. **Every push** triggers automatic build and deploy
4. **Preview deployments** for pull requests

### Manual Deployment

For platforms without Git integration:

```bash
# Build locally
npm run build

# Upload .next folder and other files
# Start with npm start on server
```

---

## 💰 Cost Comparison

| Platform | Free Tier | Paid Starting | Best For |
|----------|-----------|---------------|----------|
| Vercel | ✅ Generous | $20/mo | Next.js sites |
| Netlify | ✅ 100GB | $19/mo | Static sites |
| Railway | $5 credit/mo | $5/mo | Quick deploys |
| DigitalOcean | ❌ | $5/mo | Full control |
| AWS Amplify | ✅ Limited | Pay-as-you-go | AWS ecosystem |
| VPS | ❌ | $5/mo+ | Complete control |

---

## 🎯 Recommended Setup

For this website, we recommend:

1. **Development/Staging**: Vercel free tier
2. **Production**: Vercel Pro ($20/mo) or Netlify Pro ($19/mo)
3. **Why**: 
   - No server management
   - Automatic HTTPS
   - Global CDN
   - Automatic deployments
   - Perfect for Next.js

---

## 📞 Support

If you need help with deployment:
- Check Next.js deployment docs: https://nextjs.org/docs/deployment
- Platform-specific support: Check each platform's documentation
- AdVantage Media: contact@advantage-media.in
