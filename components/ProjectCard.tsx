'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/supabase';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-100px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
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
  );
}
