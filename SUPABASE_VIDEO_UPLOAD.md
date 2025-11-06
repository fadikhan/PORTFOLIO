# Upload Video to Supabase Storage

## Step-by-Step Guide

### 1. Create Storage Bucket (if not exists)

1. Go to your Supabase Dashboard: https://app.supabase.com
2. Select your project
3. Navigate to **Storage** in the left sidebar
4. Click **New bucket**
5. Create bucket with these settings:
   - **Name**: `assets`
   - **Public**: ✅ Yes (check the box)
   - **File size limit**: 50MB or higher
   - Click **Create bucket**

### 2. Set Up Storage Policy

1. Click on the `assets` bucket
2. Go to **Policies** tab
3. Click **New Policy**
4. Select **Get started quickly** → **Allow public read access**
5. Click **Review** → **Save policy**

Or run this SQL in the SQL Editor:

```sql
-- Allow public read access to assets bucket
CREATE POLICY "Public Access to Assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'assets');

-- Optional: Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload to assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'assets');
```

### 3. Upload Your Video

#### Option A: Via Supabase Dashboard (Easiest)

1. Click on the `assets` bucket
2. Create a folder called `videos` (optional but recommended)
3. Click **Upload file**
4. Select your video file (e.g., `hero-video.mp4`)
5. Click **Upload**
6. Once uploaded, click on the file
7. Copy the **Public URL**

The URL will look like:
```
https://[your-project-ref].supabase.co/storage/v1/object/public/assets/videos/hero-video.mp4
```

#### Option B: Via Code (For Automation)

Create a script to upload:

```javascript
// scripts/upload-video.js
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function uploadVideo() {
  try {
    // Read video file
    const videoFile = fs.readFileSync('./path/to/your/hero-video.mp4');
    
    // Upload to Supabase
    const { data, error } = await supabase.storage
      .from('assets')
      .upload('videos/hero-video.mp4', videoFile, {
        contentType: 'video/mp4',
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('assets')
      .getPublicUrl('videos/hero-video.mp4');

    console.log('✅ Video uploaded successfully!');
    console.log('📹 Public URL:', publicUrl);
    console.log('\nAdd this URL to your Hero component:');
    console.log(`<source src="${publicUrl}" type="video/mp4" />`);

  } catch (error) {
    console.error('❌ Upload failed:', error);
  }
}

uploadVideo();
```

Run with:
```bash
node scripts/upload-video.js
```

### 4. Update Hero Component

Once you have the public URL, update `components/Hero.tsx`:

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source
    src="https://[your-project-ref].supabase.co/storage/v1/object/public/assets/videos/hero-video.mp4"
    type="video/mp4"
  />
</video>
```

### 5. Environment Variable (Optional)

For easier management, add to `.env.local`:

```env
NEXT_PUBLIC_HERO_VIDEO_URL=https://[your-project-ref].supabase.co/storage/v1/object/public/assets/videos/hero-video.mp4
```

Then use in Hero component:

```tsx
<source
  src={process.env.NEXT_PUBLIC_HERO_VIDEO_URL}
  type="video/mp4"
/>
```

## Video Preparation Checklist

Before uploading, optimize your video:

### ✅ Recommended Specs
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080 (Full HD)
- **Duration**: 10-30 seconds
- **File Size**: Under 10MB (5MB ideal)
- **Frame Rate**: 24-30 fps
- **Bitrate**: 2-5 Mbps
- **Audio**: Remove (not needed for background)

### 🛠️ Compress Video with FFmpeg

```bash
# Install FFmpeg
# macOS: brew install ffmpeg
# Windows: Download from ffmpeg.org

# Compress video
ffmpeg -i input.mp4 \
  -vcodec h264 \
  -acodec none \
  -b:v 2M \
  -vf scale=1920:1080 \
  -r 30 \
  output.mp4

# Create even smaller version
ffmpeg -i input.mp4 \
  -vcodec h264 \
  -acodec none \
  -b:v 1M \
  -vf scale=1280:720 \
  -r 24 \
  output-small.mp4
```

### 🌐 Online Compression Tools

If you don't want to use FFmpeg:
- **Clideo**: https://clideo.com/compress-video
- **FreeConvert**: https://www.freeconvert.com/video-compressor
- **HandBrake**: https://handbrake.fr/ (Desktop app)

## Folder Structure in Supabase

Recommended organization:

```
assets/
├── videos/
│   ├── hero-video.mp4
│   ├── hero-video-mobile.mp4 (optional smaller version)
│   └── about-video.mp4
├── images/
│   └── hero-poster.jpg (fallback image)
└── ...
```

## Troubleshooting

### Video Not Loading

1. **Check bucket is public**:
   - Go to Storage → assets → Settings
   - Ensure "Public bucket" is enabled

2. **Check policy exists**:
   - Go to Storage → assets → Policies
   - Should see "Public Access" policy

3. **Check URL is correct**:
   - Format: `https://[project-ref].supabase.co/storage/v1/object/public/assets/videos/filename.mp4`
   - No extra slashes or spaces

4. **Check file uploaded**:
   - Go to Storage → assets → videos
   - File should be visible

### CORS Issues

If you get CORS errors, check:
1. Bucket is set to public
2. Policy allows SELECT operations
3. URL is using the public endpoint

### Slow Loading

1. **Compress video more**:
   - Target 2-5MB file size
   - Lower bitrate or resolution

2. **Add poster image**:
   ```tsx
   <video poster="/hero-poster.jpg">
   ```

3. **Use lazy loading**:
   ```tsx
   <video preload="none">
   ```

## Cost Considerations

Supabase Free Tier includes:
- **Storage**: 1GB
- **Bandwidth**: 2GB/month

For a 5MB video:
- Storage: 5MB (0.5% of free tier)
- Bandwidth: ~400 page loads per month

If you exceed limits:
- Upgrade to Pro plan ($25/month)
- Or use external CDN (Cloudinary, Bunny CDN)

## Alternative: Use CDN

For high-traffic sites, consider:

1. **Cloudinary** (Free tier: 25GB/month):
   ```tsx
   <source src="https://res.cloudinary.com/your-cloud/video/upload/hero-video.mp4" />
   ```

2. **Bunny CDN** (Pay as you go, very cheap):
   - Upload to Bunny Storage
   - Use CDN URL in your app

3. **AWS S3 + CloudFront**:
   - More complex setup
   - Best for large scale

## Next Steps

1. ✅ Create `assets` bucket in Supabase
2. ✅ Set up public access policy
3. ✅ Prepare and compress your video
4. ✅ Upload video to `assets/videos/`
5. ✅ Copy the public URL
6. ✅ Update Hero component with the URL
7. ✅ Test on localhost
8. ✅ Deploy to production

---

Need help? Check:
- [Supabase Storage Docs](https://supabase.com/docs/guides/storage)
- [Video Optimization Guide](https://web.dev/video/)
