# Video Background Setup Guide

## Adding Your Own Video

### Option 1: Local Video File (Recommended for Production)

1. **Prepare your video:**
   - Format: MP4 (H.264 codec) for best compatibility
   - Resolution: 1920x1080 (Full HD) or 3840x2160 (4K)
   - Duration: 10-30 seconds (will loop)
   - File size: Keep under 5MB for fast loading (compress if needed)

2. **Optimize your video:**
   - Use tools like [HandBrake](https://handbrake.fr/) or [FFmpeg](https://ffmpeg.org/)
   - Recommended settings:
     - Codec: H.264
     - Bitrate: 2-5 Mbps
     - Frame rate: 24-30 fps
     - Remove audio track (not needed for background video)

3. **Add to your project:**
   ```bash
   # Place video in public folder
   portfolio-supabase-kiro/public/hero-video.mp4
   ```

4. **Update Hero component:**
   ```tsx
   <video
     autoPlay
     loop
     muted
     playsInline
     className="absolute inset-0 w-full h-full object-cover"
   >
     <source src="/hero-video.mp4" type="video/mp4" />
   </video>
   ```

### Option 2: Supabase Storage

1. **Upload to Supabase:**
   - Go to Storage → `assets` bucket
   - Create folder: `videos`
   - Upload your video file

2. **Get public URL:**
   ```
   https://your-project.supabase.co/storage/v1/object/public/assets/videos/hero-video.mp4
   ```

3. **Update Hero component:**
   ```tsx
   <source 
     src="https://your-project.supabase.co/storage/v1/object/public/assets/videos/hero-video.mp4" 
     type="video/mp4" 
   />
   ```

### Option 3: External CDN

Use services like:
- **Cloudinary**: Free tier available
- **Vimeo**: Professional video hosting
- **AWS S3 + CloudFront**: Scalable solution

## Free Stock Video Resources

If you need placeholder videos:

1. **Pexels Videos**: https://www.pexels.com/videos/
2. **Pixabay**: https://pixabay.com/videos/
3. **Coverr**: https://coverr.co/
4. **Mixkit**: https://mixkit.co/free-stock-video/

## Video Optimization Tips

### Compress Video with FFmpeg

```bash
# Install FFmpeg first
# macOS: brew install ffmpeg
# Windows: Download from ffmpeg.org

# Compress video
ffmpeg -i input.mp4 -vcodec h264 -acodec none -b:v 2M output.mp4

# Create WebM version for better compression
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 1M -c:a libvorbis output.webm
```

### Multiple Format Support

For best browser compatibility, provide multiple formats:

```tsx
<video autoPlay loop muted playsInline>
  <source src="/hero-video.webm" type="video/webm" />
  <source src="/hero-video.mp4" type="video/mp4" />
</video>
```

## Customization Options

### Adjust Overlay Darkness

In `components/Hero.tsx`, change the overlay opacity:

```tsx
{/* Lighter overlay */}
<div className="absolute inset-0 bg-black/20" />

{/* Darker overlay */}
<div className="absolute inset-0 bg-black/60" />

{/* Gradient overlay */}
<div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
```

### Add Blur Effect

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover blur-sm"
>
```

### Slow Motion Effect

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
  style={{ playbackRate: 0.5 }}
>
```

### Zoom Animation

Add to video element:

```tsx
className="absolute inset-0 w-full h-full object-cover scale-110 animate-slow-zoom"
```

Add to `tailwind.config.js`:

```js
animation: {
  'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
},
keyframes: {
  slowZoom: {
    '0%': { transform: 'scale(1)' },
    '100%': { transform: 'scale(1.1)' },
  },
},
```

## Performance Considerations

### Lazy Loading

For better initial page load, consider lazy loading the video:

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  preload="none"  // Don't preload
  poster="/hero-poster.jpg"  // Show image until video loads
>
```

### Mobile Optimization

Show image on mobile, video on desktop:

```tsx
{/* Mobile - Image */}
<div className="md:hidden absolute inset-0">
  <Image
    src="/hero-mobile.jpg"
    alt="Hero background"
    fill
    className="object-cover"
    priority
  />
</div>

{/* Desktop - Video */}
<video
  autoPlay
  loop
  muted
  playsInline
  className="hidden md:block absolute inset-0 w-full h-full object-cover"
>
  <source src="/hero-video.mp4" type="video/mp4" />
</video>
```

### Reduce Video Quality on Slow Connections

```tsx
'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [videoQuality, setVideoQuality] = useState('high');

  useEffect(() => {
    // Check connection speed
    const connection = (navigator as any).connection;
    if (connection && connection.effectiveType === '4g') {
      setVideoQuality('high');
    } else {
      setVideoQuality('low');
    }
  }, []);

  return (
    <video>
      <source 
        src={videoQuality === 'high' ? '/hero-hd.mp4' : '/hero-sd.mp4'} 
        type="video/mp4" 
      />
    </video>
  );
}
```

## Troubleshooting

### Video Not Playing

1. **Check autoplay policy:**
   - Video must be muted for autoplay to work
   - Add `playsInline` attribute for iOS

2. **Check file format:**
   - Use H.264 codec for MP4
   - Ensure video is properly encoded

3. **Check file path:**
   - Files in `public/` folder are served from root `/`
   - Example: `public/video.mp4` → `src="/video.mp4"`

### Video Not Looping

Ensure `loop` attribute is present:
```tsx
<video autoPlay loop muted playsInline>
```

### Video Flickering on Loop

Add seamless loop by:
1. Ensuring first and last frames are similar
2. Using video editing software to create seamless loop
3. Or use a longer video

## Accessibility

Always provide fallback content:

```tsx
<video autoPlay loop muted playsInline>
  <source src="/hero-video.mp4" type="video/mp4" />
  <p>Your browser doesn't support HTML5 video.</p>
</video>
```

Add reduced motion support:

```tsx
'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  return (
    <>
      {prefersReducedMotion ? (
        <Image src="/hero-static.jpg" alt="Hero" fill />
      ) : (
        <video autoPlay loop muted playsInline>
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
```

---

For more help, check:
- [MDN Video Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
- [Web.dev Video Best Practices](https://web.dev/video/)
