# Supabase Storage Setup Guide

This guide explains how to configure storage buckets in Supabase for your portfolio website.

## Creating Storage Buckets

1. Go to your Supabase project dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **New bucket**

Create the following three buckets:

### 1. Projects Bucket
- **Name**: `projects`
- **Public**: Yes (check the public checkbox)
- **File size limit**: 50MB (recommended)
- **Allowed MIME types**: Leave empty for all image types

### 2. Posts Bucket
- **Name**: `posts`
- **Public**: Yes
- **File size limit**: 50MB
- **Allowed MIME types**: Leave empty for all image types

### 3. Assets Bucket
- **Name**: `assets`
- **Public**: Yes
- **File size limit**: 50MB
- **Allowed MIME types**: Leave empty for all types

## Setting Up Storage Policies

For each bucket, you need to set up policies to allow public read access.

### Option 1: Using the Dashboard (Recommended)

1. Click on a bucket name
2. Go to **Policies** tab
3. Click **New Policy**
4. Select **Get started quickly** → **Allow public read access**
5. Click **Review** and then **Save policy**

Repeat for all three buckets.

### Option 2: Using SQL

Run this SQL in the SQL Editor:

```sql
-- Allow public read access to projects bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'projects');

-- Allow public read access to posts bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'posts');

-- Allow public read access to assets bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'assets');
```

## Uploading Images

### Via Dashboard

1. Click on a bucket
2. Click **Upload file**
3. Select your image(s)
4. Click **Upload**

### Via Code (Example)

```typescript
import { supabase } from '@/lib/supabase';

async function uploadProjectImage(file: File) {
  const fileName = `${Date.now()}-${file.name}`;
  
  const { data, error } = await supabase.storage
    .from('projects')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) throw error;

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('projects')
    .getPublicUrl(fileName);

  return publicUrl;
}
```

## Getting Image URLs

After uploading, you can get the public URL:

### Format
```
https://[your-project-ref].supabase.co/storage/v1/object/public/[bucket-name]/[file-path]
```

### Example
```
https://abcdefghijk.supabase.co/storage/v1/object/public/projects/my-image.jpg
```

## Organizing Files

Recommended folder structure within buckets:

```
projects/
  ├── project-1/
  │   ├── cover.jpg
  │   ├── gallery-1.jpg
  │   └── gallery-2.jpg
  ├── project-2/
  │   └── ...

posts/
  ├── 2024/
  │   ├── 01/
  │   │   └── post-cover.jpg
  │   └── 02/
  │       └── ...

assets/
  ├── hero/
  │   └── background.jpg
  ├── about/
  │   └── profile.jpg
  └── icons/
      └── ...
```

## Image Optimization Tips

1. **Compress images** before uploading (use tools like TinyPNG)
2. **Use appropriate formats**:
   - JPEG for photos
   - PNG for graphics with transparency
   - WebP for best compression (Next.js will auto-convert)
3. **Recommended dimensions**:
   - Project covers: 1200x800px
   - Blog covers: 1200x630px
   - Gallery images: 1920x1080px

## Troubleshooting

### Images not loading?
- Check bucket is set to **public**
- Verify storage policies are correctly set
- Check the URL format is correct

### Upload fails?
- Check file size is under limit
- Verify you have storage quota available
- Check file name doesn't contain special characters

### Need authentication for uploads?
For admin panels, you can add authenticated upload policies:

```sql
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'projects');
```

## Storage Limits

Free tier includes:
- 1GB storage
- 2GB bandwidth per month

For production sites, consider upgrading to Pro plan for:
- 100GB storage
- 200GB bandwidth
- Better performance

## Next Steps

1. Create all three buckets
2. Set up public read policies
3. Upload some test images
4. Update your database records with the image URLs
5. Run `npm run seed` to populate with example data
