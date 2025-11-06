# Pre-Deployment Checklist

Complete this checklist before deploying your portfolio to production.

## 🔧 Configuration

- [ ] All environment variables are set in `.env.local`
- [ ] `.env.example` is updated with all required variables
- [ ] `.gitignore` includes `.env.local` and sensitive files
- [ ] Supabase project is properly configured
- [ ] Storage buckets are created and public
- [ ] Database tables are created (run migrations)

## 📝 Content

- [ ] Replace placeholder text with your actual content
- [ ] Update `MY_PORTFOLIO_INFO.txt` with your information
- [ ] Add your projects to Supabase database
- [ ] Upload your images to Supabase storage
- [ ] Upload your hero video
- [ ] Add your logo files (`logo.png`, `logo-animated.gif`)
- [ ] Add your hero text image (`hero-text.png`)
- [ ] Add info page backgrounds (`info-bg.png`, `info-bg-mobile.png`)
- [ ] Add favicon (`app/favicon.ico`)

## 🎨 Customization

- [ ] Update colors in `tailwind.config.js` (if needed)
- [ ] Update fonts in `app/layout.tsx`
- [ ] Customize navbar links in `components/Navbar.tsx`
- [ ] Update footer information in `components/Footer.tsx`
- [ ] Update contact email in `components/ContactForm.tsx`
- [ ] Update social links in `components/Footer.tsx`

## 🔒 Security

- [ ] Supabase RLS policies are enabled
- [ ] Admin routes are protected
- [ ] API keys are not exposed in client code
- [ ] CORS is properly configured
- [ ] Rate limiting is considered for API routes

## 🧪 Testing

- [ ] Test all pages locally
- [ ] Test contact form submission
- [ ] Test admin panel login
- [ ] Test project creation/editing
- [ ] Test image uploads
- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Check console for errors
- [ ] Verify all links work

## 📱 Responsive Design

- [ ] Test on mobile (320px - 480px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (1280px+)
- [ ] Test on large screens (1920px+)
- [ ] Check navigation menu on mobile
- [ ] Verify images scale properly

## ⚡ Performance

- [ ] Images are optimized (use WebP format when possible)
- [ ] Videos are compressed
- [ ] Unused dependencies are removed
- [ ] Build completes without errors: `npm run build`
- [ ] No console errors in production build
- [ ] Lighthouse score is acceptable (>80)

## 🔍 SEO

- [ ] Page titles are descriptive
- [ ] Meta descriptions are added
- [ ] Open Graph tags are configured
- [ ] Twitter Card tags are configured
- [ ] Sitemap is generated (optional)
- [ ] robots.txt is configured (optional)

## 📧 Email Setup (Optional)

- [ ] Resend account created
- [ ] API key obtained
- [ ] `RESEND_API_KEY` added to environment variables
- [ ] `CONTACT_EMAIL` configured
- [ ] Test email sending

## 🚀 Deployment Platform

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project connected to Vercel
- [ ] Environment variables added to Vercel
- [ ] Custom domain configured (optional)

## 📊 Analytics (Optional)

- [ ] Google Analytics configured
- [ ] Vercel Analytics enabled
- [ ] Error tracking setup (Sentry)
- [ ] Uptime monitoring configured

## 📚 Documentation

- [ ] README.md is updated
- [ ] DEPLOYMENT_GUIDE.md is reviewed
- [ ] All setup guides are complete
- [ ] Comments in code are clear

## ✅ Final Checks

- [ ] Run `npm run build` successfully
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] All images load correctly
- [ ] All links work
- [ ] Contact form works
- [ ] Admin panel accessible
- [ ] Mobile navigation works
- [ ] Video plays correctly

## 🎉 Post-Deployment

- [ ] Test live site thoroughly
- [ ] Check all pages on production
- [ ] Verify SSL certificate
- [ ] Test contact form on live site
- [ ] Share portfolio URL
- [ ] Update resume/CV with portfolio link
- [ ] Share on social media

---

## Quick Test Commands

```bash
# Build the project
npm run build

# Start production server locally
npm start

# Run linter
npm run lint

# Test build output
npm run build && npm start
```

## Common Issues

**Build fails:**
- Check for TypeScript errors
- Verify all dependencies are installed
- Check environment variables

**Images not loading:**
- Verify Supabase storage URLs
- Check bucket permissions
- Ensure images are uploaded

**Contact form not working:**
- Check Supabase connection
- Verify API route is working
- Check browser console for errors

---

**Once all items are checked, you're ready to deploy! 🚀**
