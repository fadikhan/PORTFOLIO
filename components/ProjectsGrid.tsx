'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Project } from '@/lib/supabase';

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  // Define a sophisticated masonry layout pattern for up to 8 projects
  const getGridLayout = (index: number, total: number) => {
    // Pattern: Large hero, then varied sizes
    if (index === 0) return 'col-span-2 row-span-2'; // Hero - large
    if (index === 1) return 'col-span-1 row-span-1'; // Small
    if (index === 2) return 'col-span-1 row-span-1'; // Small
    if (index === 3) return 'col-span-2 row-span-1'; // Wide
    if (index === 4) return 'col-span-1 row-span-2'; // Tall
    if (index === 5) return 'col-span-1 row-span-1'; // Small
    if (index === 6) return 'col-span-1 row-span-1'; // Small
    if (index === 7) return 'col-span-1 row-span-1'; // Small
    return 'col-span-1 row-span-1';
  };

  return (
    <section id="projects" className="relative" style={{ backgroundColor: '#171717' }}>
      <div className="w-full relative">
        {/* Gradient Overlay for Header */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#171717] via-[#171717]/80 to-transparent z-10 pointer-events-none" />
        
        {/* Header - Positioned over the gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 pt-24"
        >
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-3">Selected Work</p>
          <h2 className="text-5xl md:text-7xl font-light tracking-tight text-white">
            Recent Projects
          </h2>
        </motion.div>

        {projects.length === 0 ? (
          <div className="text-center py-32 border border-gray-800 rounded-lg">
            <p className="text-white text-lg mb-6">
              No projects yet. Configure Supabase and add projects.
            </p>
            <code className="text-sm bg-gray-900 px-4 py-2 rounded text-gray-400 mb-8 inline-block">
              npm run seed
            </code>
          </div>
        ) : (
          <>
            {/* Uniform Grid - No gaps, edge to edge, max 10 tiles */}
            <div className="grid grid-cols-2 md:grid-cols-5 auto-rows-[250px] gap-0">
              {projects.slice(0, 10).map((project, index) => {
                const gridClass = 'col-span-1 row-span-1'; // All tiles same size
                
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={gridClass}
                  >
                    <Link href={`/projects/${project.slug}`} className="block h-full">
                      <div className="group relative overflow-hidden h-full w-full bg-gray-900 cursor-pointer">
                        {/* Background Image */}
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                          style={{ backgroundImage: `url(${project.cover_url})` }}
                        />
                        
                        {/* Hover Overlay - Bottom Aligned */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/85 transition-all duration-500 opacity-0 group-hover:opacity-100">
                          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            {/* Single line layout */}
                            <div className="flex items-center justify-between gap-4">
                              {/* Left side - Title and Role */}
                              <div className="flex-1 min-w-0">
                                <h3 className="text-xl md:text-2xl font-bold text-white mb-1 truncate">{project.title}</h3>
                                <p className="text-xs text-gray-400 uppercase tracking-wider">{project.role}</p>
                              </div>
                              
                              {/* Right side - Tools and CTA */}
                              <div className="flex items-center gap-4">
                                {/* Tools */}
                                <div className="hidden md:flex gap-2">
                                  {project.tools.slice(0, 2).map((tool) => (
                                    <span
                                      key={tool}
                                      className="text-xs px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm text-white whitespace-nowrap"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>
                                
                                {/* CTA */}
                                <div className="flex items-center gap-2 text-white whitespace-nowrap">
                                  <span className="text-sm font-medium">View Project</span>
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Gradient with Button */}
            {projects.length > 10 && (
              <div className="relative h-48">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/80 to-transparent" />
                
                {/* Button on top of gradient */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative z-10 flex items-center justify-center h-full"
                >
                  <a
                    href="/projects"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 transition-all font-semibold tracking-wide uppercase text-sm group"
                  >
                    Show All Projects
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </motion.div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
