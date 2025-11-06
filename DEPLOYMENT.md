# Deployment Guide

Complete guide for deploying your portfolio to production.

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Supabase project set up and configured

## Step-by-Step Deployment

### 1. Prepare Your Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio website"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (or leave default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

6. Click **"Deploy"**

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts and add environment variables when asked
```

### 3. Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Navigate to **Settings** → **Domains**
3. Add your custom domain
4. Update DNS records as instructed by Vercel

### 4. Set Up Continuous Deployment

Vercel automatically sets up continuous deployment:
- Push to `main` branch → automatic production deployment
- Push to other branches → automatic preview deployments
- Pull requests → automatic preview URLs

### 5. Verify Deployment

1. Visit your Vercel deployment URL
2. Check that:
   - All pages load correctly
   - Images from Supabase display
   - Contact form works
   - Project modals open
   - Blog posts load

## Environment Variables

### Required Variables

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anonymous key | Supabase Dashboard → Settings → API |

### Adding Variables in Vercel

1. Go to project **Settings** → **Environment Variables**
2. Add each variable:
   - **Key**: Variable name
   - **Value**: Variable value
   - **Environments**: Select all (Production, Preview, Development)
3. Click **Save**
4. Redeploy if needed

## Supabase Production Configuration

### 1. Enable RLS (Row Level Security)

Already configured in migration file, but verify:

```sql
-- Check RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
```

### 2. Configure Storage Buckets

Ensure all buckets are public:
1. Go to **Storage** in Supabase
2. For each bucket (`projects`, `posts`, `assets`):
   - Click bucket name
   - Go to **Policies**
   - Ensure "Public Access" policy exists

### 3. Set Up Database Backups

1. Go to **Database** → **Backups**
2. Enable automatic backups (Pro plan)
3. Or manually backup regularly:
   ```bash
   # Using Supabase CLI
   supabase db dump -f backup.sql
   ```

### 4. Monitor Usage

1. Go to **Settings** → **Usage**
2. Monitor:
   - Database size
   - Storage usage
   - Bandwidth
   - API requests

## Performance Optimization

### 1. Enable Caching

Already configured in `next.config.js`:
- Image optimization
- Static page generation
- ISR (Incremental Static Regeneration)

### 2. Optimize Images

Before uploading to Supabase:
- Compress images (use TinyPNG, Squoosh)
- Use appropriate dimensions
- Convert to WebP when possible

### 3. Database Indexes

Already created in migration:
- Indexes on `slug` columns
- Indexes on `published` columns
- Indexes on `order` and `created_at`

### 4. CDN Configuration

Vercel automatically provides:
- Global CDN
- Edge caching
- Automatic SSL

## Monitoring and Analytics

### Vercel Analytics

1. Go to project dashboard
2. Navigate to **Analytics** tab
3. Enable Vercel Analytics (free tier available)

### Supabase Monitoring

1. Go to **Reports** in Supabase dashboard
2. Monitor:
   - API requests
   - Database performance
   - Storage usage

### Error Tracking (Optional)

Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for user analytics

## Troubleshooting

### Build Fails

**Issue**: Build fails on Vercel

**Solutions**:
1. Check build logs in Vercel dashboard
2. Verify all dependencies are in `package.json`
3. Test build locally: `npm run build`
4. Check TypeScript errors: `npm run lint`

### Environment Variables Not Working

**Issue**: Supabase connection fails

**Solutions**:
1. Verify variables are set in Vercel
2. Check variable names match exactly
3. Ensure variables start with `NEXT_PUBLIC_`
4. Redeploy after adding variables

### Images Not Loading

**Issue**: Images from Supabase don't display

**Solutions**:
1. Check bucket is public
2. Verify storage policies
3. Check image URLs are correct
4. Verify `next.config.js` has correct domains

### 404 on Dynamic Routes

**Issue**: Project or blog pages return 404

**Solutions**:
1. Check data exists in Supabase
2. Verify `published` is set to `true`
3. Check slug matches URL
4. Clear Vercel cache and redeploy

## Security Best Practices

### 1. Environment Variables

- Never commit `.env.local` to git
- Use different keys for development/production
- Rotate keys periodically

### 2. Supabase Security

- Keep RLS enabled
- Use appropriate policies
- Don't expose service role key
- Monitor API usage for anomalies

### 3. Rate Limiting

Consider adding rate limiting for:
- Contact form submissions
- API routes
- Authentication endpoints

### 4. CORS Configuration

Already configured in Supabase:
- Allow your domain
- Restrict to necessary origins

## Scaling Considerations

### When to Upgrade

Consider upgrading Supabase plan when:
- Storage exceeds 1GB
- Bandwidth exceeds 2GB/month
- Need more database connections
- Require daily backups

### Performance Tips

1. **Database**:
   - Add indexes for frequently queried fields
   - Use connection pooling
   - Optimize queries

2. **Storage**:
   - Use CDN for images
   - Implement lazy loading
   - Compress assets

3. **Frontend**:
   - Enable ISR for dynamic pages
   - Use React Server Components
   - Minimize client-side JavaScript

## Maintenance

### Regular Tasks

- **Weekly**: Check error logs
- **Monthly**: Review analytics
- **Quarterly**: Update dependencies
- **As needed**: Backup database

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update all dependencies
npm update

# Update Next.js specifically
npm install next@latest react@latest react-dom@latest

# Test thoroughly after updates
npm run build
npm run dev
```

## Rollback Procedure

If deployment has issues:

1. **Vercel**: 
   - Go to **Deployments**
   - Find previous working deployment
   - Click **"Promote to Production"**

2. **Database**:
   - Restore from backup if needed
   - Revert migrations if necessary

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Supabase Production Checklist](https://supabase.com/docs/guides/platform/going-into-prod)
- [Vercel Support](https://vercel.com/support)

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All images display
- [ ] Contact form works
- [ ] Project modals open
- [ ] Blog posts load
- [ ] Mobile responsive
- [ ] SEO meta tags present
- [ ] Analytics configured
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Error monitoring set up

---

Your portfolio is now live! 🎉
