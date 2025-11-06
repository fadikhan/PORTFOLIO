# Storage Bucket Setup Guide

## The Issue
You're seeing "Failed to load assets. Make sure the bucket exists and is public" because the storage buckets haven't been created yet in your Supabase project.

## Solution: Create Buckets in Supabase Dashboard

### Step 1: Go to Storage
Visit: https://app.supabase.com/project/eflitnuuhrstddzjtobi/storage/buckets

### Step 2: Create Three Buckets

Click "New bucket" and create each of these:

#### Bucket 1: assets
- Name: `assets`
- ✅ Check "Public bucket"
- File size limit: 50 MB
- Allowed MIME types: Leave empty (allows all)
- Click "Create bucket"

#### Bucket 2: projects
- Name: `projects`
- ✅ Check "Public bucket"
- File size limit: 50 MB
- Allowed MIME types: Leave empty (allows all)
- Click "Create bucket"

#### Bucket 3: posts
- Name: `posts`
- ✅ Check "Public bucket"
- File size limit: 50 MB
- Allowed MIME types: Leave empty (allows all)
- Click "Create bucket"

### Step 3: Verify Bucket Policies

For each bucket, click on it and go to "Policies" tab. You should see:

**Public Access Policy:**
- Operation: SELECT
- Policy name: "Public Access"
- Definition: `(bucket_id = 'bucket-name'::text)`

If the policy doesn't exist, create it:
1. Click "New Policy"
2. Choose "For full customization"
3. Policy name: `Public read access`
4. Allowed operation: SELECT
5. Policy definition:
```sql
bucket_id = 'assets'
```
(Replace 'assets' with the bucket name)

### Step 4: Test the Setup

After creating the buckets, refresh your admin page and the assets should load without errors.

You can also run this test script:
```bash
node scripts/test-bucket.js
```

It should now show your buckets and allow file uploads!

## Quick Checklist
- [ ] Created `assets` bucket (public)
- [ ] Created `projects` bucket (public)
- [ ] Created `posts` bucket (public)
- [ ] Verified each bucket has public read policy
- [ ] Refreshed admin page - no more errors!

## Alternative: SQL Method

If you prefer SQL, you can also run this in the SQL Editor:

```sql
-- This won't work with anon key, you need to run it in Supabase SQL Editor
insert into storage.buckets (id, name, public)
values 
  ('assets', 'assets', true),
  ('projects', 'projects', true),
  ('posts', 'posts', true)
on conflict (id) do nothing;

-- Create policies for public read access
create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'assets' );

create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'projects' );

create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'posts' );
```

But the dashboard method is easier and more reliable!
