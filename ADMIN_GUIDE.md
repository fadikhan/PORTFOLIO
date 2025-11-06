# Admin Panel Guide

## Accessing the Admin Panel

Visit: **http://localhost:3000/admin** (or your deployed URL + `/admin`)

## Features

### 1. Projects Management

**Add New Project:**
1. Click "+ Add Project" button
2. Fill in the form:
   - **Title**: Project name
   - **Slug**: URL-friendly identifier (e.g., "my-project")
   - **Description**: Full project description
   - **Role**: Your role (e.g., "Full Stack Developer")
   - **Tools**: Comma-separated list (e.g., "React, Next.js, TypeScript")
   - **Cover Image URL**: Main project image
   - **Gallery URLs**: Additional images (one per line)
   - **Order**: Display order (lower numbers appear first)
   - **Published**: Check to make visible on site
3. Click "Create Project"

**Edit Project:**
- Click "Edit" button on any project
- Update fields
- Click "Update Project"

**Delete Project:**
- Click "Delete" button
- Confirm deletion

**Publish/Unpublish:**
- Click "Publish" or "Unpublish" to toggle visibility

### 2. Blog Posts Management

**Add New Post:**
1. Click "+ Add Post" button
2. Fill in the form:
   - **Title**: Post title
   - **Slug**: URL-friendly identifier
   - **Excerpt**: Short description
   - **Body**: Full content (supports Markdown)
   - **Cover Image URL**: Post cover image
   - **Published**: Check to make visible
3. Click "Create Post"

**Markdown Support:**
The body field supports Markdown formatting:
- `# Heading 1`
- `## Heading 2`
- `**bold text**`
- `*italic text*`
- `[link text](url)`
- `` `code` ``
- And more!

### 3. Contact Messages

View all messages submitted through your contact form:
- Name and email of sender
- Message content
- Submission date/time
- Delete messages when handled

## Image Management

### Option 1: Use Supabase Storage

1. Go to Supabase Dashboard → Storage
2. Upload images to `assets`, `projects`, or `posts` buckets
3. Copy the public URL
4. Paste URL in the admin form

### Option 2: Use External Services

- **Unsplash**: https://unsplash.com
- **Cloudinary**: https://cloudinary.com
- **ImgBB**: https://imgbb.com
- Or any image hosting service

## Database Permissions

The admin panel requires proper Supabase permissions:

### For Full Admin Access:

Run this SQL in Supabase SQL Editor:

```sql
-- Allow authenticated users to manage projects
CREATE POLICY "Authenticated users can manage projects"
ON projects FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to manage posts
CREATE POLICY "Authenticated users can manage posts"
ON posts FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to view contacts
CREATE POLICY "Authenticated users can view contacts"
ON contacts FOR SELECT
TO authenticated
USING (true);

-- Allow authenticated users to delete contacts
CREATE POLICY "Authenticated users can delete contacts"
ON contacts FOR DELETE
TO authenticated
USING (true);
```

### For Public Admin (No Authentication):

**⚠️ Warning**: This allows anyone to access the admin panel!

The current setup works without authentication but is NOT secure for production.

## Securing the Admin Panel

### Option 1: Add Simple Password Protection

Create `.env.local`:
```env
ADMIN_PASSWORD=your_secure_password
```

### Option 2: Use Supabase Auth

1. Enable Email auth in Supabase Dashboard
2. Add authentication to admin page
3. Require login before accessing admin features

### Option 3: Use Middleware

Create `middleware.ts` to protect `/admin` route:

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Add your authentication logic here
  const isAuthenticated = false; // Check auth status
  
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
```

## Tips & Best Practices

1. **Always use descriptive slugs** - They become part of the URL
2. **Optimize images before uploading** - Compress to reduce file size
3. **Use consistent image dimensions** - Looks better in grids
4. **Write clear descriptions** - Helps with SEO
5. **Preview before publishing** - Check the "Published" box only when ready
6. **Use the Order field** - Control which projects appear first
7. **Backup your data** - Export from Supabase regularly

## Keyboard Shortcuts

- **Esc**: Close modal forms
- **Tab**: Navigate form fields
- **Enter**: Submit forms (when focused on input)

## Troubleshooting

### "Failed to save project"
- Check Supabase connection
- Verify all required fields are filled
- Check browser console for errors

### Images not loading
- Verify image URLs are accessible
- Check Supabase storage bucket is public
- Ensure URLs start with `https://`

### Can't delete items
- Check Supabase RLS policies
- Verify database permissions
- Check browser console for errors

## Future Enhancements

Consider adding:
- Image upload directly from admin panel
- Rich text editor for blog posts
- Drag-and-drop project ordering
- Bulk actions (delete multiple, publish multiple)
- Analytics dashboard
- User authentication
- Activity logs

---

Need help? Check the Supabase documentation or the project README.
