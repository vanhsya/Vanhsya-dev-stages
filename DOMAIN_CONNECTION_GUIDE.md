# 🌐 Domain Connection Guide - VANHSYA Website

## 🎯 Overview
This guide will help you connect your custom domain (`vanhsya.com`) to your Vercel deployment.

## 📋 Prerequisites
- ✅ Vercel account with project deployed
- ✅ Domain name registered (vanhsya.com)
- ✅ Access to domain DNS settings
- ✅ VANHSYA website successfully built

## 🚀 Step 1: Deploy to Vercel

### **Quick Deployment Commands**
```bash
# 1. Login to Vercel (choose Continue with Email)
npx vercel login

# 2. Deploy to production
npx vercel --prod

# 3. Follow prompts:
# - Project name: vanhsya-website
# - Directory: ./
# - Override settings: No
```

### **Expected Output**
```
✅ Production: https://vanhsya-website.vercel.app
✅ Deployed to production (1m 23s)
✅ Unique URL: https://vanhsya-website-abc123.vercel.app
```

## 🌐 Step 2: Configure Custom Domain

### **In Vercel Dashboard**

1. **Navigate to Project Settings**
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Select your `vanhsya-website` project
   - Click "Settings" tab
   - Select "Domains" from sidebar

2. **Add Primary Domain**
   ```
   Domain: vanhsya.com
   Purpose: Primary domain
   ```
   - Click "Add Domain"
   - Vercel will provide DNS instructions

3. **Add WWW Subdomain**
   ```
   Domain: www.vanhsya.com  
   Purpose: Redirect to primary
   ```
   - Click "Add Domain"
   - Configure as redirect to `vanhsya.com`

## ⚙️ Step 3: DNS Configuration

### **Required DNS Records**

#### **For Apex Domain (vanhsya.com)**
```dns
Type: A
Name: @ (or leave blank)
Value: 76.76.19.19
TTL: 3600 (1 hour)
```

#### **For WWW Subdomain**
```dns
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600 (1 hour)
```

#### **For Vercel Subdomain (Optional)**
```dns
Type: CNAME
Name: vanhsya-website
Value: cname.vercel-dns.com
TTL: 3600 (1 hour)
```

### **Popular DNS Providers**

#### **Cloudflare**
1. Login to Cloudflare dashboard
2. Select your domain `vanhsya.com`
3. Go to "DNS" tab
4. Add the required A and CNAME records
5. Set proxy status to "DNS Only" initially

#### **GoDaddy**
1. Login to GoDaddy account
2. Go to "My Products" → "DNS"
3. Select `vanhsya.com`
4. Add/modify DNS records as specified
5. Save changes

#### **Namecheap**
1. Login to Namecheap account
2. Go to "Domain List"
3. Click "Manage" next to `vanhsya.com`
4. Select "Advanced DNS" tab
5. Add the required records

#### **Google Domains**
1. Go to Google Domains
2. Select `vanhsya.com`
3. Click "DNS" in left sidebar
4. Add custom resource records
5. Save configuration

## 🔍 Step 4: Verification & Testing

### **DNS Propagation Check**
```bash
# Check if DNS has propagated
nslookup vanhsya.com
nslookup www.vanhsya.com

# Online tools:
# - https://whatsmydns.net
# - https://dnschecker.org
```

### **Expected Results**
```bash
vanhsya.com → 76.76.19.19
www.vanhsya.com → cname.vercel-dns.com
```

### **Timeline**
- **DNS Propagation**: 5-30 minutes (can take up to 48 hours)
- **SSL Certificate**: 24-48 hours after DNS propagation
- **Full Availability**: Usually within 1 hour

## 🔒 Step 5: SSL Certificate

### **Automatic SSL (Vercel)**
- Vercel automatically provisions SSL certificates
- Uses Let's Encrypt for free certificates
- Automatically renews every 90 days
- Enforces HTTPS redirects

### **Verification**
```bash
# Test SSL certificate
curl -I https://vanhsya.com

# Expected headers:
# HTTP/2 200
# strict-transport-security: max-age=63072000
```

## ⚡ Step 6: Performance Optimization

### **Cloudflare Integration (Recommended)**

1. **Enable Cloudflare**
   - Add domain to Cloudflare
   - Update nameservers at registrar
   - Enable proxy for A records

2. **Cloudflare Settings**
   ```
   SSL/TLS: Full (Strict)
   Always Use HTTPS: On
   Automatic HTTPS Rewrites: On
   Brotli Compression: On
   Rocket Loader: On
   Mirage: On
   Polish: Lossless
   ```

3. **Page Rules**
   ```
   vanhsya.com/* → Cache Everything, Browser TTL: 1 year
   www.vanhsya.com/* → Forwarding URL (301) to https://vanhsya.com$1
   ```

## 🎯 Step 7: Final Configuration

### **Vercel Environment Variables**
```env
NEXT_PUBLIC_SITE_URL=https://vanhsya.com
NEXT_PUBLIC_VERCEL_URL=vanhsya.com
NEXT_PUBLIC_DOMAIN=vanhsya.com
```

### **Update Next.js Config**
```typescript
// next.config.ts
const nextConfig: NextConfig = {
  // ... existing config
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{type: 'host', value: 'www.vanhsya.com'}],
        destination: 'https://vanhsya.com/:path*',
        permanent: true,
      },
    ];
  },
};
```

### **Update Environment**
```bash
# Redeploy with new config
npx vercel --prod
```

## 🚨 Troubleshooting

### **Common Issues**

#### **"Domain not found" Error**
```bash
# Check DNS propagation
dig vanhsya.com
dig www.vanhsya.com

# Solution: Wait for DNS propagation (up to 48 hours)
```

#### **SSL Certificate Error**
```bash
# Check certificate status in Vercel dashboard
# Force renewal if needed
```

#### **Redirect Loop**
```bash
# Check Cloudflare SSL setting
# Should be "Full (Strict)" not "Flexible"
```

#### **502/503 Errors**
```bash
# Check Vercel deployment status
# Verify build completed successfully
npx vercel ls
```

## ✅ Success Verification Checklist

- [ ] `https://vanhsya.com` loads successfully
- [ ] `https://www.vanhsya.com` redirects to main domain
- [ ] SSL certificate shows as valid (green lock)
- [ ] All 102 pages are accessible
- [ ] Mobile version works perfectly
- [ ] Performance score 95+ on PageSpeed Insights
- [ ] Search Console verification successful

## 📊 Expected Performance Metrics

### **After Domain Connection**
```
PageSpeed Insights Score: 95-100
First Contentful Paint: <1.5s
Largest Contentful Paint: <2.5s
Cumulative Layout Shift: <0.1
Time to Interactive: <3.5s
```

### **Global CDN Coverage**
- ✅ Americas: <100ms
- ✅ Europe: <80ms  
- ✅ Asia-Pacific: <120ms
- ✅ Africa: <200ms

## 🎉 Launch Celebration!

Once your domain is connected, your VANHSYA website will be:

🌍 **Globally Accessible**: `https://vanhsya.com`
🔒 **Secure**: SSL/TLS encryption
⚡ **Fast**: Global CDN with edge caching
📱 **Mobile-Optimized**: Perfect on all devices
🤖 **AI-Powered**: Full suite of immigration tools
💎 **Enterprise-Grade**: Production-ready infrastructure

**Your immigration services empire is now LIVE!** 🚀

---

## 📞 Need Help?

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify DNS propagation using online tools
3. Contact your domain registrar for DNS support
4. Check Vercel dashboard for deployment status

Your website is ready to serve clients worldwide! 🌟
