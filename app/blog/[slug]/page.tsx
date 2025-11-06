import { notFound } from 'next/navigation';
import { fetchPostBySlug, fetchPosts } from '@/lib/supabase';
import BlogArticle from '@/components/BlogArticle';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await fetchPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const post = await fetchPostBySlug(params.slug);
    return {
      title: `${post.title} - Blog`,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        images: [post.cover_url],
        type: 'article',
      },
    };
  } catch {
    return {
      title: 'Post Not Found',
    };
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  try {
    const post = await fetchPostBySlug(params.slug);
    return <BlogArticle post={post} />;
  } catch {
    notFound();
  }
}
