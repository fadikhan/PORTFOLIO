# Deployment Guide

This guide will help you deploy your portfolio to Vercel (recommended) or any other hosting platform.

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Supabase project (already configured)
- (Optional) Resend account for email notifications

## Step 1: Prepare Your Repository

1. **Initialize Git (if not already done)**
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **Create a GitHub repository**
   - Go to [github.com](https://github.com) and create a new repository
   - Follow the instructions to push your code:
```bash
git remote add origin https://github.com/yourusername/your-repo-name.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure your project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

5. **Add Environment Variables** (click "Environment Variables"):
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://eflitnuuhrstddzjtobi.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbGl0bnV1aHJzdGRkemp0b2JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MDIzMDMsImV4cCI6MjA3NzQ3ODMwM30.KdNrXy2cUXbW5MLs77cpOQJiX613CoJadwepvGmYTUo
   NEXT_PUBLIC_HERO_VIDEO_URL=https://eflitnuuhrstddzjtobi.supabase.co/storage/v1/object/public/Videos/Hero/faddzillaa.mp4
   RESEND_API_KEY=your_resend_api_key (optional)
   CONTACT_EMAIL=realfaddzillaa@gmail.com
   ```

6. Click "Deploy"
7. Wait for deployment to complete (usually 2-3 minutes)

### Option B: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts and add environment variables when asked.

## Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update your domain's DNS settings as instructed by Vercel

## Step 4: Post-Deployment Checklist

- [ ] Test all pages (Home, Projects, Info, Admin)
- [ ] Test contact form submission
- [ ] Verify images and videos load correctly
- [ ] Test admin panel functionality
- [ ] Check mobile responsiveness
- [ ] Test navigation links
- [ ] Verify SEO metadata

## Step 5: Enable Email Notifications (Optional)

If you haven't set up Resend yet:

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to Vercel environment variables:
   - Go to Project Settings → Environment Variables
   - Add `RESEND_API_KEY` with your key
   - Redeploy the project

## Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- Deploy on every push to main branch
- Create preview deployments for pull requests
- Run builds and tests

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Verify environment variables are set correctly

### Images Not Loading
- Check Supabase storage bucket permissions
- Verify image URLs in environment variables
- Ensure buckets are public

### Contact Form Not Working
- Verify Supabase environment variables
- Check browser console for errors
- Test API route: `https://yourdomain.com/api/contact`

### Admin Panel Access Issues
- Clear browser cache
- Check Supabase authentication settings
- Verify RLS policies are correct

## Alternative Hosting Platforms

### Netlify
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Railway
1. Connect GitHub repository
2. Add environment variables
3. Deploy

### Self-Hosted (VPS)
```bash
npm run build
npm start
```

Use PM2 for process management:
```bash
npm install -g pm2
pm2 start npm --name "portfolio" -- start
pm2 save
pm2 startup
```

## Performance Optimization

After deployment, consider:
- Enable Vercel Analytics
- Set up monitoring (Sentry, LogRocket)
- Configure CDN for static assets
- Enable image optimization
- Set up caching headers

## Security Checklist

- [ ] Environment variables are not exposed in client code
- [ ] Supabase RLS policies are properly configured
- [ ] Admin routes are protected
- [ ] CORS is properly configured
- [ ] Rate limiting is enabled for API routes

## Monitoring

Set up monitoring for:
- Uptime (UptimeRobot, Pingdom)
- Performance (Vercel Analytics, Google Analytics)
- Errors (Sentry)
- User behavior (Hotjar, Microsoft Clarity)

## Backup Strategy

- Supabase provides automatic backups
- Export database regularly via Supabase dashboard
- Keep local copies of important data
- Version control all code changes

## Support

For issues:
1. Check Vercel deployment logs
2. Review Supabase logs
3. Check browser console
4. Review this documentation

## Next Steps

After successful deployment:
1. Share your portfolio URL
2. Update social media links
3. Add to your resume/CV
4. Submit to portfolio directories
5. Share on LinkedIn, Twitter, etc.

---

**Your portfolio is now live! 🎉**

Vercel URL: `https://your-project.vercel.app`
Custom Domain: `https://yourdomain.com` (if configured)
