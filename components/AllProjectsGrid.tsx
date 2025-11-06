'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/supabase';

interface AllProjectsGridProps {
  projects: Project[];
}

export default function AllProjectsGrid({ projects }: AllProjectsGridProps) {
  return (
    <div className="min-h-screen pt-32 pb-16 px-6 md:px-12" style={{ backgroundColor: '#171717' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <Link
            href="/"
            className="inline-flex items-center text-white hover:text-gray-300 transition-colors mb-8 group"
          >
            <svg
              className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform"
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
            <span className="text-sm tracking-wider uppercase font-bold">Back to Home</span>
          </Link>

          <h1 className="text-5xl md:text-7xl font-bold tracking-wider text-white mb-4">
            All Projects
          </h1>
          <p className="text-white text-lg font-semibold tracking-wide">
            A complete showcase of my creative work
          </p>
        </motion.div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-20 border border-gray-800 rounded-lg">
            <p className="text-white text-lg mb-4">
              No projects yet. Configure Supabase and run the seed script.
            </p>
            <code className="text-sm bg-gray-900 px-4 py-2 rounded text-white">
              npm run seed
            </code>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                    {/* Image */}
                    <Image
                      src={project.cover_url}
                      alt={project.title}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-30"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      loading="lazy"
                    />

                    {/* Overlay with project name on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="text-center px-6">
                        <h3 className="text-2xl md:text-3xl font-bold tracking-wider text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-white tracking-widest uppercase font-bold">
                          {project.role}
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center mt-4">
                          {project.tools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="text-xs text-white tracking-wide"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom gradient with minimal info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                      <div className="flex flex-wrap gap-2">
                        {project.tools.slice(0, 2).map((tool) => (
                          <span
                            key={tool}
                            className="text-xs text-white/80 tracking-wide"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
