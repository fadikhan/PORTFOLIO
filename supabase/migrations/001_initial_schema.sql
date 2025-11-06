-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  role TEXT NOT NULL,
  tools TEXT[] NOT NULL DEFAULT '{}',
  cover_url TEXT NOT NULL,
  gallery TEXT[] NOT NULL DEFAULT '{}',
  published BOOLEAN DEFAULT false,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Posts table
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  cover_url TEXT NOT NULL,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contacts table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX idx_projects_published ON projects(published);
CREATE INDEX idx_projects_order ON projects("order");
CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_posts_published ON posts(published);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Allow public read access to published content
CREATE POLICY "Public can view published projects"
  ON projects FOR SELECT
  USING (published = true);

CREATE POLICY "Public can view published posts"
  ON posts FOR SELECT
  USING (published = true);

-- Allow anyone to insert contacts (for contact form)
CREATE POLICY "Anyone can submit contact form"
  ON contacts FOR INSERT
  WITH CHECK (true);

-- Storage buckets setup (run these in Supabase dashboard or via API)
-- Bucket: projects (public)
-- Bucket: posts (public)
-- Bucket: assets (public)

-- Storage policies (apply in Supabase dashboard)
-- Allow public read access to all buckets
-- Allow authenticated users to upload (optional, for admin panel)
