# Stack Sans Notch Font Setup

## Download the Font

Stack Sans Notch is a custom font. You need to download the font files and place them in this folder.

### Option 1: If you have the font files

1. Place the following files in this folder (`public/fonts/`):
   - `StackSansNotch-Regular.woff2`
   - `StackSansNotch-Bold.woff2`

### Option 2: Download from a font provider

If you don't have the font files, you can:

1. **Purchase/Download** Stack Sans Notch from:
   - Font foundry website
   - Adobe Fonts
   - Google Fonts (if available)
   - Other font providers

2. **Convert to WOFF2** (if needed):
   - Use online converter: https://cloudconvert.com/ttf-to-woff2
   - Or use FontSquirrel: https://www.fontsquirrel.com/tools/webfont-generator

3. **Place files here**:
   ```
   public/fonts/
   ├── StackSansNotch-Regular.woff2
   └── StackSansNotch-Bold.woff2
   ```

### Option 3: Use a similar font temporarily

If you can't get Stack Sans Notch, use a similar font:

**Similar fonts:**
- Inter (Google Fonts)
- DM Sans (Google Fonts)
- Space Grotesk (Google Fonts)
- Manrope (Google Fonts)

To use Inter instead, update `app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-stack-sans',
  display: 'swap',
});

// Then use inter.variable in the html tag
<html lang="en" className={inter.variable}>
```

## Current Setup

The app is configured to use:
- **Navbar**: Stack Sans Notch Bold with wider tracking
- **Body**: Stack Sans Notch Regular

## File Structure

```
public/fonts/
├── StackSansNotch-Regular.woff2  ← Place here
├── StackSansNotch-Bold.woff2     ← Place here
└── FONT_SETUP.md                 ← This file
```

## Troubleshooting

### Fonts not loading?

1. **Check file names** match exactly:
   - `StackSansNotch-Regular.woff2`
   - `StackSansNotch-Bold.woff2`

2. **Check file location**: Must be in `public/fonts/`

3. **Restart dev server**: 
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

4. **Clear browser cache**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Using different font weights?

Update `app/layout.tsx`:

```tsx
const stackSans = localFont({
  src: [
    {
      path: '../public/fonts/StackSansNotch-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  // ...
});
```

## Alternative: Use Google Fonts

If you prefer using Google Fonts, here's how to use Inter (similar to Stack Sans):

1. Update `app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-stack-sans',
  weight: ['400', '700'],
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-stack-sans">
        {children}
      </body>
    </html>
  );
}
```

2. No font files needed - Google Fonts loads automatically!

---

Once you place the font files, refresh your browser to see Stack Sans Notch in action! 🎨
