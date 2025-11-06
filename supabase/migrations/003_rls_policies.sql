-- RLS Policies for Admin Access
-- WARNING: These policies allow anyone to manage data without authentication
-- This is suitable for a personal portfolio but NOT for production apps with multiple users

-- Projects table policies
CREATE POLICY "Allow public read access to projects"
ON projects FOR SELECT
USING (true);

CREATE POLICY "Allow public insert to projects"
ON projects FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow public update to projects"
ON projects FOR UPDATE
USING (true);

CREATE POLICY "Allow public delete from projects"
ON projects FOR DELETE
USING (true);

-- Posts table policies
CREATE POLICY "Allow public read access to posts"
ON posts FOR SELECT
USING (true);

CREATE POLICY "Allow public insert to posts"
ON posts FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow public update to posts"
ON posts FOR UPDATE
USING (true);

CREATE POLICY "Allow public delete from posts"
ON posts FOR DELETE
USING (true);

-- Contacts table policies
CREATE POLICY "Allow public read access to contacts"
ON contacts FOR SELECT
USING (true);

CREATE POLICY "Allow public insert to contacts"
ON contacts FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow public update to contacts"
ON contacts FOR UPDATE
USING (true);

CREATE POLICY "Allow public delete from contacts"
ON contacts FOR DELETE
USING (true);
