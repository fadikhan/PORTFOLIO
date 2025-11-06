# Portfolio Website with Supabase

A modern, production-ready portfolio website built with Next.js 14, Tailwind CSS, Framer Motion, and Supabase. Features a cinematic full-screen hero, project showcase with modal routing, blog system, and contact form.

## ✨ Features

- **Cinematic Hero Section** - Full-screen hero with parallax effects and smooth animations
- **Dynamic Project Showcase** - Responsive grid with hover effects and modal detail views
- **Deep-linkable Project Modals** - Modal routing with URL support (`/projects/:slug`)
- **Blog System** - Markdown-powered blog with syntax highlighting
- **Contact Form** - Form validation with Supabase integration
- **Smooth Animations** - Framer Motion for page transitions and interactions
- **Fully Responsive** - Mobile-first design with adaptive layouts
- **SEO Optimized** - Dynamic meta tags and Open Graph images
- **Accessible** - ARIA labels, keyboard navigation, and focus management
- **Type-Safe** - Built with TypeScript for reliability

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A Supabase account ([sign up free](https://supabase.com))

### 1. Clone and Install

```bash
cd portfolio-supabase-kiro
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Project Settings** → **API** and copy:
   - Project URL
   - Anon/Public Key

### 3. Run Database Migration

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the contents of `supabase/migrations/001_initial_schema.sql`
3. Paste and run the SQL to create tables and policies

### 4. Configure Storage Buckets

1. Go to **Storage** in Supabase dashboard
2. Create three public buckets:
   - `projects`
   - `posts`
   - `assets`
3. Set bucket policies to allow public read access:
   - Go to each bucket's policies
   - Add policy: "Public Access" for SELECT operations

### 5. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace with your actual Supabase credentials from step 2.

### 6. Seed Example Data

```bash
npm run seed
```

This will populate your database with 6 example projects and 3 blog posts.

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
portfolio-supabase-kiro/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with navbar and footer
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles and Tailwind
│   ├── projects/[slug]/     # Dynamic project detail pages
│   └── blog/                # Blog pages
│       ├── page.tsx         # Blog list
│       └── [slug]/page.tsx  # Blog article
├── components/              # React components
│   ├── Navbar.tsx          # Navigation with mobile menu
│   ├── Hero.tsx            # Full-screen hero with parallax
│   ├── ProjectsGrid.tsx    # Responsive project grid
│   ├── ProjectCard.tsx     # Individual project card
│   ├── ProjectDetailModal.tsx  # Modal with image gallery
│   ├── About.tsx           # About section
│   ├── ContactForm.tsx     # Contact form with validation
│   ├── BlogList.tsx        # Blog post grid
│   ├── BlogArticle.tsx     # Blog post detail
│   └── Footer.tsx          # Site footer
├── lib/
│   └── supabase.ts         # Supabase client and helpers
├── supabase/
│   └── migrations/         # Database schema
├── scripts/
│   └── seed.js            # Database seeding script
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Customization

### Brand Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    // Your brand color
    500: '#0ea5e9',
    600: '#0284c7',
    // ...
  },
}
```

### Content

- **Projects**: Add/edit in Supabase `projects` table
- **Blog Posts**: Add/edit in Supabase `posts` table
- **About Section**: Edit `components/About.tsx`
- **Hero Text**: Edit `components/Hero.tsx`

### Images

Upload images to Supabase Storage buckets and reference them in your database records.

## 📦 Database Schema

### Projects Table

| Column      | Type      | Description                    |
|-------------|-----------|--------------------------------|
| id          | UUID      | Primary key                    |
| title       | TEXT      | Project title                  |
| slug        | TEXT      | URL-friendly identifier        |
| description | TEXT      | Project description            |
| role        | TEXT      | Your role in the project       |
| tools       | TEXT[]    | Technologies used              |
| cover_url   | TEXT      | Cover image URL                |
| gallery     | TEXT[]    | Additional image URLs          |
| published   | BOOLEAN   | Visibility status              |
| order       | INTEGER   | Display order                  |

### Posts Table

| Column      | Type      | Description                    |
|-------------|-----------|--------------------------------|
| id          | UUID      | Primary key                    |
| title       | TEXT      | Post title                     |
| slug        | TEXT      | URL-friendly identifier        |
| excerpt     | TEXT      | Short description              |
| body        | TEXT      | Markdown content               |
| cover_url   | TEXT      | Cover image URL                |
| published   | BOOLEAN   | Visibility status              |

### Contacts Table

| Column      | Type      | Description                    |
|-------------|-----------|--------------------------------|
| id          | UUID      | Primary key                    |
| name        | TEXT      | Sender name                    |
| email       | TEXT      | Sender email                   |
| message     | TEXT      | Message content                |
| created_at  | TIMESTAMP | Submission time                |

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

Vercel will automatically:
- Build your Next.js application
- Set up continuous deployment
- Provide a production URL

### Environment Variables in Vercel

1. Go to your project settings
2. Navigate to **Environment Variables**
3. Add both variables with your Supabase credentials
4. Redeploy if needed

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run seed     # Seed database with example data
```

## 🎯 Key Features Explained

### Modal Routing

Projects open in modals but have their own URLs (`/projects/project-slug`). This allows:
- Direct linking to projects
- Browser back/forward navigation
- SEO benefits

### Image Optimization

Next.js Image component automatically:
- Optimizes images for different screen sizes
- Lazy loads images below the fold
- Serves modern formats (WebP)

### Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus trap in modals
- Form validation with error messages

### Performance

- Server-side rendering for initial load
- Static generation for project/blog pages
- Incremental Static Regeneration (ISR)
- Optimized images and fonts

## 📝 Adding Content

### Add a New Project

1. Upload images to Supabase Storage (`projects` bucket)
2. Insert a new row in the `projects` table:

```sql
INSERT INTO projects (title, slug, description, role, tools, cover_url, gallery, published, "order")
VALUES (
  'My New Project',
  'my-new-project',
  'Project description here',
  'Full Stack Developer',
  ARRAY['Next.js', 'TypeScript', 'Tailwind'],
  'https://your-supabase-url/storage/v1/object/public/projects/cover.jpg',
  ARRAY['https://your-supabase-url/storage/v1/object/public/projects/img1.jpg'],
  true,
  7
);
```

### Add a Blog Post

1. Upload cover image to Supabase Storage (`posts` bucket)
2. Insert a new row in the `posts` table with markdown content

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Deployment**: Vercel
- **Markdown**: react-markdown

## 📄 License

MIT License - feel free to use this project for your portfolio!

## 🤝 Support

For issues or questions:
1. Check the [Supabase documentation](https://supabase.com/docs)
2. Check the [Next.js documentation](https://nextjs.org/docs)
3. Review the code comments for implementation details

## 🎨 Color Token Reference

Quick reference for brand color adjustments in `tailwind.config.js`:

- `primary.*` - Main brand color (buttons, links, accents)
- `dark.*` - Background and text colors
- Adjust these to match your brand identity

Example usage in components:
- `bg-primary-600` - Primary button background
- `text-primary-400` - Accent text
- `bg-dark-950` - Main background
- `text-dark-300` - Secondary text

---

Built with ❤️ using Next.js and Supabase
