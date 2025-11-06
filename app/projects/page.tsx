import { fetchProjects } from '@/lib/supabase';
import AllProjectsGrid from '@/components/AllProjectsGrid';

export const revalidate = 60;

export const metadata = {
  title: 'All Projects - Portfolio',
  description: 'Browse all my creative projects and development work',
};

export default async function AllProjectsPage() {
  let projects: any[] = [];

  try {
    projects = await fetchProjects();
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    projects = [];
  }

  return <AllProjectsGrid projects={projects} />;
}
