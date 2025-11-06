import Hero from '@/components/Hero';
import ProjectsGrid from '@/components/ProjectsGrid';
import About from '@/components/About';
import ContactForm from '@/components/ContactForm';
import { fetchProjects } from '@/lib/supabase';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  let projects: any[] = [];
  
  try {
    projects = await fetchProjects();
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    // Return empty array if Supabase is not configured
    projects = [];
  }

  return (
    <>
      <Hero />
      <About />
      <ProjectsGrid projects={projects} />
      <ContactForm />
    </>
  );
}
