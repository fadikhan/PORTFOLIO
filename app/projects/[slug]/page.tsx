import { notFound } from 'next/navigation';
import { fetchProjectBySlug, fetchProjects } from '@/lib/supabase';
import ProjectDetailModal from '@/components/ProjectDetailModal';
import type { Metadata } from 'next';

export const revalidate = 60;
export const dynamicParams = true;

// Generate static params for all projects
export async function generateStaticParams() {
  try {
    const projects = await fetchProjects();
    return projects.map((project) => ({
      slug: project.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Dynamic metadata for SEO and Open Graph
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const project = await fetchProjectBySlug(params.slug);
    return {
      title: `${project.title} - Portfolio`,
      description: project.description,
      openGraph: {
        title: project.title,
        description: project.description,
        images: [project.cover_url],
        type: 'website',
      },
    };
  } catch {
    return {
      title: 'Project Not Found',
    };
  }
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  console.log('🔍 ProjectPage - Received slug:', params.slug);
  
  try {
    const project = await fetchProjectBySlug(params.slug);
    
    if (!project) {
      console.log('❌ Project not found for slug:', params.slug);
      notFound();
    }
    
    console.log('✅ Project found:', project.title);
    return <ProjectDetailModal project={project} />;
  } catch (error) {
    console.error('❌ Error fetching project for slug:', params.slug, error);
    notFound();
  }
}
