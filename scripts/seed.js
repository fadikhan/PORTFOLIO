// Seed script to populate Supabase with example data
// Run with: npm run seed

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables');
  console.error('Make sure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Example projects data
const projects = [
  {
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    description: 'A modern e-commerce platform built with Next.js and Stripe. Features include product catalog, shopping cart, checkout flow, and order management. Implemented with server-side rendering for optimal SEO and performance.',
    role: 'Full Stack Developer',
    tools: ['Next.js', 'React', 'TypeScript', 'Stripe', 'Tailwind CSS'],
    cover_url: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 1,
  },
  {
    title: 'Social Media Dashboard',
    slug: 'social-media-dashboard',
    description: 'Analytics dashboard for social media management. Real-time data visualization, post scheduling, and engagement metrics. Built with React and D3.js for interactive charts and graphs.',
    role: 'Frontend Developer',
    tools: ['React', 'D3.js', 'Redux', 'Material-UI', 'Node.js'],
    cover_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 2,
  },
  {
    title: 'Fitness Tracking App',
    slug: 'fitness-tracking-app',
    description: 'Mobile-first fitness tracking application with workout plans, progress tracking, and social features. Integrated with wearable devices for real-time health data synchronization.',
    role: 'Mobile Developer',
    tools: ['React Native', 'Firebase', 'Redux', 'HealthKit', 'Google Fit'],
    cover_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 3,
  },
  {
    title: 'Real Estate Marketplace',
    slug: 'real-estate-marketplace',
    description: 'Property listing platform with advanced search filters, virtual tours, and mortgage calculator. Features interactive maps and neighborhood insights powered by location APIs.',
    role: 'Full Stack Developer',
    tools: ['Next.js', 'PostgreSQL', 'Mapbox', 'AWS S3', 'Tailwind CSS'],
    cover_url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 4,
  },
  {
    title: 'AI Content Generator',
    slug: 'ai-content-generator',
    description: 'AI-powered content creation tool for marketers and writers. Generates blog posts, social media content, and marketing copy using GPT-4. Includes tone adjustment and SEO optimization.',
    role: 'AI Integration Specialist',
    tools: ['Next.js', 'OpenAI API', 'Python', 'FastAPI', 'Redis'],
    cover_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1676277791608-ac5c30f8b6e3?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1675557009875-65c8e6e0e5e5?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 5,
  },
  {
    title: 'Project Management Tool',
    slug: 'project-management-tool',
    description: 'Collaborative project management platform with kanban boards, gantt charts, and team communication. Real-time updates using WebSockets and comprehensive reporting features.',
    role: 'Lead Developer',
    tools: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Docker'],
    cover_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
    ],
    published: true,
    order: 6,
  },
];

// Example blog posts
const posts = [
  {
    title: 'Building Modern Web Applications with Next.js 14',
    slug: 'building-modern-web-apps-nextjs-14',
    excerpt: 'Explore the latest features in Next.js 14 and learn how to build performant, SEO-friendly web applications with the new App Router.',
    body: `# Building Modern Web Applications with Next.js 14

Next.js 14 brings exciting new features and improvements that make building modern web applications easier than ever.

## Server Components

Server Components are a game-changer for React applications. They allow you to render components on the server, reducing the JavaScript bundle size sent to the client.

\`\`\`jsx
// app/page.tsx
export default async function Page() {
  const data = await fetch('https://api.example.com/data');
  return <div>{data}</div>;
}
\`\`\`

## App Router

The new App Router provides a more intuitive way to structure your application with file-based routing and layouts.

## Performance Improvements

Next.js 14 includes significant performance improvements, including faster builds and optimized image loading.

> "Next.js 14 is the fastest and most reliable version yet." - Vercel Team

## Conclusion

With these new features, Next.js 14 is the perfect framework for building modern web applications.`,
    cover_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=800&fit=crop',
    published: true,
  },
  {
    title: 'Mastering Tailwind CSS: Tips and Tricks',
    slug: 'mastering-tailwind-css-tips-tricks',
    excerpt: 'Discover advanced Tailwind CSS techniques to streamline your styling workflow and create beautiful, responsive designs.',
    body: `# Mastering Tailwind CSS: Tips and Tricks

Tailwind CSS has revolutionized the way we write CSS. Here are some advanced tips to level up your Tailwind game.

## Custom Utilities

Create custom utilities in your tailwind.config.js:

\`\`\`js
module.exports = {
  theme: {
    extend: {
      spacing: {
        '128': '32rem',
      }
    }
  }
}
\`\`\`

## Responsive Design

Use responsive modifiers to create adaptive layouts:

- \`sm:\` for small screens
- \`md:\` for medium screens
- \`lg:\` for large screens

## Dark Mode

Implement dark mode with the \`dark:\` modifier.

## Conclusion

These tips will help you write cleaner, more maintainable CSS with Tailwind.`,
    cover_url: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200&h=800&fit=crop',
    published: true,
  },
  {
    title: 'The Future of Web Development in 2024',
    slug: 'future-web-development-2024',
    excerpt: 'A look at emerging trends and technologies shaping the future of web development, from AI integration to edge computing.',
    body: `# The Future of Web Development in 2024

The web development landscape is evolving rapidly. Here's what to expect in 2024.

## AI Integration

AI tools are becoming essential for developers:

- Code completion with GitHub Copilot
- Automated testing
- Content generation

## Edge Computing

Edge computing brings computation closer to users, reducing latency and improving performance.

## WebAssembly

WebAssembly enables high-performance applications in the browser.

## Conclusion

Stay ahead by embracing these emerging technologies.`,
    cover_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop',
    published: true,
  },
];

async function seed() {
  console.log('🌱 Starting seed process...\n');

  try {
    // Seed projects
    console.log('📦 Seeding projects...');
    const { data: projectsData, error: projectsError } = await supabase
      .from('projects')
      .insert(projects)
      .select();

    if (projectsError) {
      console.error('❌ Error seeding projects:', projectsError);
    } else {
      console.log(`✅ Successfully seeded ${projectsData.length} projects\n`);
    }

    // Seed blog posts
    console.log('📝 Seeding blog posts...');
    const { data: postsData, error: postsError } = await supabase
      .from('posts')
      .insert(posts)
      .select();

    if (postsError) {
      console.error('❌ Error seeding posts:', postsError);
    } else {
      console.log(`✅ Successfully seeded ${postsData.length} blog posts\n`);
    }

    console.log('🎉 Seed process completed successfully!');
    console.log('\n📌 Next steps:');
    console.log('1. Run: npm run dev');
    console.log('2. Visit: http://localhost:3000');
    console.log('3. Configure storage buckets in Supabase dashboard');
  } catch (error) {
    console.error('❌ Unexpected error during seed:', error);
    process.exit(1);
  }
}

seed();
