-- Create settings table for site configuration
CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default social media links
INSERT INTO settings (key, value) VALUES
  ('social_linkedin', 'https://linkedin.com/in/yourprofile'),
  ('social_instagram', 'https://instagram.com/yourprofile'),
  ('social_behance', 'https://behance.net/yourprofile')
ON CONFLICT (key) DO NOTHING;

-- Enable RLS
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access" ON settings
  FOR SELECT USING (true);

-- Allow authenticated users to update (for admin)
CREATE POLICY "Allow authenticated update" ON settings
  FOR UPDATE USING (auth.role() = 'authenticated');
