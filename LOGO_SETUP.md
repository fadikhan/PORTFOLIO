# Logo Setup Instructions

## Quick Setup

1. **Save your logo image** (the FADDZILLA image you showed me)
2. **Rename it to**: `logo.png`
3. **Place it in**: `portfolio-supabase-kiro/public/logo.png`
4. **Refresh your browser** - the logo will appear!

## File Location

```
portfolio-supabase-kiro/
├── public/
│   └── logo.png  ← Place your logo here
├── components/
│   └── Navbar.tsx  ← Already updated to use the logo
└── ...
```

## Logo Specifications

Your FADDZILLA logo looks great! For best results:

- **Format**: PNG (keeps transparency)
- **Recommended size**: 400-600px wide
- **Height**: 100-150px tall
- **File size**: Under 100KB
- **Background**: Transparent (already looks good!)

## What I've Done

✅ Updated `Navbar.tsx` to use an image logo instead of text
✅ Set up proper sizing and hover effects
✅ Made it responsive for mobile and desktop
✅ Added proper Next.js Image optimization

## Customization

### Adjust Logo Size

In `components/Navbar.tsx`, change the dimensions:

```tsx
// Current size
<Link href="/" className="relative h-8 w-32">

// Larger logo
<Link href="/" className="relative h-10 w-40">

// Smaller logo
<Link href="/" className="relative h-6 w-24">
```

### Logo Visibility on Different Backgrounds

The logo will automatically work on both:
- Dark video background (when at top of page)
- White background (when scrolled)

If you need to adjust visibility, you can add filters:

```tsx
<Image
  src="/logo.png"
  alt="Faddzilla"
  fill
  className={`object-contain object-left transition-all ${
    isScrolled ? '' : 'brightness-0 invert'  // Makes logo white on dark bg
  }`}
  priority
/>
```

### Different Logos for Light/Dark Backgrounds

If you want separate logos:

```tsx
{/* Logo for dark background */}
{!isScrolled && (
  <Image src="/logo-light.png" alt="Faddzilla" fill />
)}

{/* Logo for light background */}
{isScrolled && (
  <Image src="/logo-dark.png" alt="Faddzilla" fill />
)}
```

## Alternative: Use Supabase Storage

You can also store the logo in Supabase:

1. Upload to Supabase Storage: `assets/logo.png`
2. Get the public URL
3. Update Navbar:
   ```tsx
   <Image
     src="https://your-project.supabase.co/storage/v1/object/public/assets/logo.png"
     alt="Faddzilla"
     fill
   />
   ```

## Troubleshooting

### Logo Not Showing

1. **Check file name**: Must be exactly `logo.png` (lowercase)
2. **Check location**: Must be in `public/` folder
3. **Refresh browser**: Hard refresh with Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. **Check console**: Open browser DevTools for any errors

### Logo Too Big/Small

Adjust the `h-8 w-32` classes in Navbar.tsx:
- `h-8` = height (2rem = 32px)
- `w-32` = width (8rem = 128px)

### Logo Not Centered

Change `object-left` to:
- `object-center` - Center aligned
- `object-right` - Right aligned

## Next Steps

1. ✅ Place `logo.png` in `public/` folder
2. ✅ Refresh browser
3. ✅ Enjoy your new logo!

The navbar is ready and waiting for your logo! 🎨
