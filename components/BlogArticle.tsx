'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import type { Post } from '@/lib/supabase';

interface BlogArticleProps {
  post: Post;
}

export default function BlogArticle({ post }: BlogArticleProps) {
  return (
    <article className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link
          href="/blog"
          className="inline-flex items-center text-dark-400 hover:text-white transition-colors mb-8"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Blog
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <header className="mb-12">
            <time className="text-sm text-dark-400 mb-4 block">
              {new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

            <p className="text-xl text-dark-300">{post.excerpt}</p>
          </header>

          {/* Cover image */}
          <div className="relative aspect-video rounded-xl overflow-hidden mb-12 bg-dark-900">
            <Image
              src={post.cover_url}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article content with markdown support */}
          <div className="prose prose-invert prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold mt-12 mb-6">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-bold mt-10 mb-4">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-bold mt-8 mb-3">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-dark-300 leading-relaxed mb-6">{children}</p>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    className="text-primary-400 hover:text-primary-300 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {children}
                  </a>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-6 space-y-2 text-dark-300">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-6 space-y-2 text-dark-300">
                    {children}
                  </ol>
                ),
                code: ({ children }) => (
                  <code className="px-2 py-1 bg-dark-800 rounded text-primary-400 text-sm">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="bg-dark-900 p-6 rounded-lg overflow-x-auto mb-6">
                    {children}
                  </pre>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-primary-500 pl-6 italic text-dark-300 my-6">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {post.body}
            </ReactMarkdown>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
