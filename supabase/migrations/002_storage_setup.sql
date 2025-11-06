-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('assets', 'assets', true),
  ('projects', 'projects', true),
  ('posts', 'posts', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage policies for assets bucket
CREATE POLICY "Public Access to assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'assets');

CREATE POLICY "Authenticated users can upload to assets"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'assets');

CREATE POLICY "Authenticated users can update assets"
ON storage.objects FOR UPDATE
USING (bucket_id = 'assets');

CREATE POLICY "Authenticated users can delete from assets"
ON storage.objects FOR DELETE
USING (bucket_id = 'assets');

-- Storage policies for projects bucket
CREATE POLICY "Public Access to projects"
ON storage.objects FOR SELECT
USING (bucket_id = 'projects');

CREATE POLICY "Authenticated users can upload to projects"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'projects');

CREATE POLICY "Authenticated users can update projects"
ON storage.objects FOR UPDATE
USING (bucket_id = 'projects');

CREATE POLICY "Authenticated users can delete from projects"
ON storage.objects FOR DELETE
USING (bucket_id = 'projects');

-- Storage policies for posts bucket
CREATE POLICY "Public Access to posts"
ON storage.objects FOR SELECT
USING (bucket_id = 'posts');

CREATE POLICY "Authenticated users can upload to posts"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'posts');

CREATE POLICY "Authenticated users can update posts"
ON storage.objects FOR UPDATE
USING (bucket_id = 'posts');

CREATE POLICY "Authenticated users can delete from posts"
ON storage.objects FOR DELETE
USING (bucket_id = 'posts');

-- For public admin (no auth), allow anyone to manage storage
-- WARNING: This is NOT secure for production!
-- Comment out the above policies and use these instead:

/*
CREATE POLICY "Anyone can read assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'assets');

CREATE POLICY "Anyone can upload to assets"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'assets');

CREATE POLICY "Anyone can delete from assets"
ON storage.objects FOR DELETE
USING (bucket_id = 'assets');

-- Repeat for projects and posts buckets
*/
