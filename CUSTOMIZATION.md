# Customization Guide

Complete guide to customizing your portfolio to match your brand and style.

## 🎨 Brand Colors

### Quick Color Change

Edit `tailwind.config.js` to change the primary brand color:

```js
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',   // Lightest
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',  // Base color
        600: '#0284c7',  // Darker (buttons)
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',  // Darkest
      },
    },
  },
}
```

### Color Usage Reference

| Element | Class | Usage |
|---------|-------|-------|
| Primary buttons | `bg-primary-600` | Call-to-action buttons |
| Hover states | `hover:bg-primary-700` | Button hover |
| Accent text | `text-primary-400` | Links, highlights |
| Borders | `border-primary-500` | Focus states |

### Popular Color Schemes

**Purple Theme**:
```js
primary: {
  500: '#8b5cf6',
  600: '#7c3aed',
  700: '#6d28d9',
}
```

**Green Theme**:
```js
primary: {
  500: '#10b981',
  600: '#059669',
  700: '#047857',
}
```

**Orange Theme**:
```js
primary: {
  500: '#f59e0b',
  600: '#d97706',
  700: '#b45309',
}
```

## 📝 Content Customization

### Hero Section

Edit `components/Hero.tsx`:

```tsx
<h1>
  Your Name
  <br />
  <span className="text-primary-400">Your Title</span>
</h1>

<p>
  Your tagline or description
</p>
```

**Background Options**:

1. **Solid Color**:
```tsx
<div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-dark-900 to-dark-950" />
```

2. **Image**:
```tsx
<div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-20" />
```

3. **Video** (add to Hero component):
```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover opacity-20"
>
  <source src="/hero-video.mp4" type="video/mp4" />
</video>
```

### About Section

Edit `components/About.tsx`:

```tsx
<p>
  Your bio and background...
</p>

// Update stats
{[
  { label: 'Years Experience', value: '5+' },
  { label: 'Projects Completed', value: '50+' },
  // Add your own stats
]}
```

### Navigation Links

Edit `components/Navbar.tsx`:

```tsx
const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
  // Add more links
];
```

### Footer

Edit `components/Footer.tsx`:

```tsx
const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/yourusername', icon: 'github' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/yourusername', icon: 'linkedin' },
  // Update with your social links
];
```

## 🖼️ Images and Assets

### Hero Background

1. Add image to `public/` folder
2. Update Hero component:
```tsx
<div className="absolute inset-0 bg-[url('/your-image.jpg')] bg-cover bg-center" />
```

### Favicon

1. Generate favicon at [favicon.io](https://favicon.io)
2. Place files in `app/` folder:
   - `favicon.ico`
   - `apple-touch-icon.png`
   - `favicon-16x16.png`
   - `favicon-32x32.png`

3. Add to `app/layout.tsx`:
```tsx
export const metadata = {
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}
```

### Logo

Replace "Portfolio" text in `components/Navbar.tsx`:

```tsx
<Link href="/">
  <Image src="/logo.png" alt="Logo" width={120} height={40} />
</Link>
```

## 🎭 Typography

### Change Fonts

1. Import fonts in `app/layout.tsx`:
```tsx
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
```

2. Update `tailwind.config.js`:
```js
fontFamily: {
  sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
  display: ['var(--font-display)', 'serif'],
},
```

3. Use in components:
```tsx
<h1 className="font-display">Heading</h1>
<p className="font-sans">Body text</p>
```

### Font Sizes

Adjust in `tailwind.config.js`:
```js
fontSize: {
  'hero': ['5rem', { lineHeight: '1.1' }],
  'display': ['3rem', { lineHeight: '1.2' }],
}
```

## ✨ Animations

### Adjust Animation Speed

Edit `tailwind.config.js`:
```js
animation: {
  'fade-in': 'fadeIn 0.3s ease-in-out', // Faster
  'slide-up': 'slideUp 0.8s ease-out',  // Slower
}
```

### Disable Animations

For accessibility or preference:
```tsx
// In any component
<motion.div
  initial={false}  // Disable initial animation
  animate={false}  // Disable all animations
>
```

### Custom Animations

Add to `tailwind.config.js`:
```js
keyframes: {
  bounce: {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(-10px)' },
  }
},
animation: {
  'bounce': 'bounce 2s infinite',
}
```

## 📱 Layout Customization

### Grid Columns

Edit `components/ProjectsGrid.tsx`:
```tsx
// Current: 3/2/1 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

// 4/2/1 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

// 2/2/1 columns (larger cards)
<div className="grid grid-cols-1 md:grid-cols-2">
```

### Container Width

Edit max-width in components:
```tsx
// Wider
<div className="max-w-8xl mx-auto">

// Narrower
<div className="max-w-5xl mx-auto">
```

### Spacing

Adjust padding/margin:
```tsx
// More spacing
<section className="py-32 px-8">

// Less spacing
<section className="py-16 px-4">
```

## 🎯 Component Variations

### Project Card Styles

**Option 1: Overlay Style** (current)
```tsx
// Title overlays image
```

**Option 2: Card Style**
```tsx
<div className="bg-dark-900 rounded-xl overflow-hidden">
  <Image src={cover} />
  <div className="p-6">
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
</div>
```

**Option 3: Minimal Style**
```tsx
<div>
  <Image src={cover} className="rounded-xl mb-4" />
  <h3 className="text-xl font-bold">{title}</h3>
  <p className="text-dark-400">{role}</p>
</div>
```

### Button Styles

Edit button classes throughout:

**Solid**:
```tsx
className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
```

**Outline**:
```tsx
className="px-8 py-4 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white rounded-lg"
```

**Ghost**:
```tsx
className="px-8 py-4 text-primary-600 hover:bg-primary-600/10 rounded-lg"
```

## 🔧 Advanced Customization

### Add New Section

1. Create component in `components/`:
```tsx
// components/Services.tsx
export default function Services() {
  return (
    <section id="services" className="py-24 px-4">
      <h2>Services</h2>
      {/* Your content */}
    </section>
  );
}
```

2. Add to `app/page.tsx`:
```tsx
import Services from '@/components/Services';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />  {/* New section */}
      <ProjectsGrid />
      {/* ... */}
    </>
  );
}
```

### Custom Project Fields

1. Update database schema:
```sql
ALTER TABLE projects ADD COLUMN client TEXT;
ALTER TABLE projects ADD COLUMN year INTEGER;
```

2. Update TypeScript type in `lib/supabase.ts`:
```tsx
export type Project = {
  // ... existing fields
  client?: string;
  year?: number;
}
```

3. Display in components:
```tsx
<p>{project.client} • {project.year}</p>
```

### Add Testimonials

1. Create table:
```sql
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT,
  content TEXT NOT NULL,
  avatar_url TEXT,
  published BOOLEAN DEFAULT false
);
```

2. Create component and fetch data

### Add Skills Section

```tsx
// components/Skills.tsx
const skills = [
  { name: 'React', level: 90 },
  { name: 'TypeScript', level: 85 },
  // ...
];

export default function Skills() {
  return (
    <section className="py-24">
      <h2>Skills</h2>
      <div className="space-y-4">
        {skills.map(skill => (
          <div key={skill.name}>
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="h-2 bg-dark-800 rounded-full">
              <div 
                className="h-full bg-primary-600 rounded-full"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## 🌐 SEO Customization

### Update Metadata

Edit `app/layout.tsx`:
```tsx
export const metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your custom description',
  keywords: ['web developer', 'designer', 'your skills'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Portfolio',
    description: 'Your custom description',
    url: 'https://yoursite.com',
    siteName: 'Your Name',
    images: ['/og-image.jpg'],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name - Portfolio',
    description: 'Your custom description',
    creator: '@yourusername',
    images: ['/og-image.jpg'],
  },
}
```

### Add Structured Data

Create `app/layout.tsx`:
```tsx
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Your Name',
  url: 'https://yoursite.com',
  jobTitle: 'Web Developer',
  sameAs: [
    'https://github.com/yourusername',
    'https://linkedin.com/in/yourusername',
  ],
};

// In layout
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

## 📊 Analytics Integration

### Google Analytics

1. Get tracking ID from Google Analytics
2. Create `app/analytics.tsx`:
```tsx
'use client';

import Script from 'next/script';

export default function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID');
        `}
      </Script>
    </>
  );
}
```

3. Add to `app/layout.tsx`:
```tsx
import Analytics from './analytics';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

Need more customization help? Check the component files for detailed comments and examples!
