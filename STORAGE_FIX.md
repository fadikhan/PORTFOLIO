# Fix Storage Bucket Issues

## Quick Fix Steps

### 1. Check if Buckets Exist

Go to Supabase Dashboard → Storage

You should see three buckets:
- `assets`
- `projects`  
- `posts`

If they don't exist, create them:
1. Click "New bucket"
2. Name: `assets` (or `projects`, `posts`)
3. Check "Public bucket"
4. Click "Create bucket"

### 2. Make Buckets Public

For each bucket:
1. Click on the bucket name
2. Click "Settings" (gear icon)
3. Make sure "Public bucket" is enabled
4. Click "Save"

### 3. Set Up Storage Policies

Go to Supabase Dashboard → Storage → Click on a bucket → Policies tab

Run this SQL in the SQL Editor (Dashboard → SQL Editor):

```sql
-- For PUBLIC admin (no authentication required)
-- WARNING: Anyone can upload/delete! Only for development!

-- Assets bucket
CREATE POLICY "Public can read assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'assets');

CREATE POLICY "Public can upload to assets"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'assets');

CREATE POLICY "Public can delete from assets"
ON storage.objects FOR DELETE
USING (bucket_id = 'assets');

-- Projects bucket
CREATE POLICY "Public can read projects"
ON storage.objects FOR SELECT
USING (bucket_id = 'projects');

CREATE POLICY "Public can upload to projects"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'projects');

CREATE POLICY "Public can delete from projects"
ON storage.objects FOR DELETE
USING (bucket_id = 'projects');

-- Posts bucket
CREATE POLICY "Public can read posts"
ON storage.objects FOR SELECT
USING (bucket_id = 'posts');

CREATE POLICY "Public can upload to posts"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'posts');

CREATE POLICY "Public can delete from posts"
ON storage.objects FOR DELETE
USING (bucket_id = 'posts');
```

### 4. Verify Supabase Credentials

Check your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Make sure:
- URL is correct (no trailing slash)
- Anon key is the correct one from Settings → API

### 5. Test Upload

1. Restart your dev server: `npm run dev`
2. Go to `/admin` → Assets Manager tab
3. Try uploading a small image
4. Check browser console for errors

## Common Issues

### "Bucket does not exist"

**Solution:**
- Bucket name must be exactly: `assets`, `projects`, or `posts` (lowercase)
- Check spelling in Supabase dashboard
- Refresh the page after creating buckets

### "New row violates row-level security policy"

**Solution:**
- Storage policies are missing or incorrect
- Run the SQL above to create policies
- Make sure buckets are set to "Public"

### "Invalid API key"

**Solution:**
- Check `.env.local` has correct credentials
- Copy fresh keys from Supabase Dashboard → Settings → API
- Restart dev server after updating `.env.local`

### Files upload but can't be viewed

**Solution:**
- Bucket must be set to "Public"
- Go to bucket Settings → Enable "Public bucket"
- Check storage policies allow SELECT

## Alternative: Create Buckets via SQL

If dashboard doesn't work, run this SQL:

```sql
-- Create buckets
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('assets', 'assets', true),
  ('projects', 'projects', true),
  ('posts', 'posts', true)
ON CONFLICT (id) DO UPDATE SET public = true;
```

## Verify Setup

Run this SQL to check your buckets:

```sql
-- Check buckets exist and are public
SELECT id, name, public 
FROM storage.buckets 
WHERE id IN ('assets', 'projects', 'posts');

-- Check policies exist
SELECT policyname, tablename 
FROM pg_policies 
WHERE tablename = 'objects';
```

You should see:
- 3 buckets with `public = true`
- Multiple policies for storage.objects

## Still Not Working?

1. **Clear browser cache** and refresh
2. **Check browser console** for specific error messages
3. **Try uploading via Supabase dashboard** first to test
4. **Verify RLS is enabled** on storage.objects table
5. **Check Supabase project is not paused** (free tier pauses after inactivity)

## Security Note

The policies above allow ANYONE to upload/delete files. For production:

1. Enable Supabase Auth
2. Require authentication for uploads/deletes
3. Only allow public SELECT (read) access
4. Use authenticated policies instead

---

Need more help? Check the Supabase Storage documentation:
https://supabase.com/docs/guides/storage
