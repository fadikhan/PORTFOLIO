import { fetchPosts } from '@/lib/supabase';
import BlogList from '@/components/BlogList';

export const revalidate = 60;

export const metadata = {
  title: 'Blog - Portfolio',
  description: 'Thoughts, tutorials, and insights on web development and design',
};

export default async function BlogPage() {
  let posts: any[] = [];
  
  try {
    posts = await fetchPosts();
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    posts = [];
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-dark-400 text-lg">
            Thoughts, tutorials, and insights on web development and design
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-dark-400 text-lg">
              No blog posts yet. Configure Supabase to see content.
            </p>
          </div>
        ) : (
          <BlogList posts={posts} />
        )}
      </div>
    </div>
  );
}
