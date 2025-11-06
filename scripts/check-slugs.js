// Check project slugs in database
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSlugs() {
  console.log('🔍 Checking project slugs...\n');
  
  const { data: projects, error } = await supabase
    .from('projects')
    .select('id, title, slug')
    .order('order');

  if (error) {
    console.error('❌ Error:', error);
    return;
  }

  projects.forEach((project) => {
    console.log(`Title: ${project.title}`);
    console.log(`Slug: "${project.slug}"`);
    console.log(`Slug (encoded): ${encodeURIComponent(project.slug)}`);
    console.log(`Has line breaks: ${project.slug.includes('\n') || project.slug.includes('\r')}`);
    console.log('---');
  });
}

checkSlugs();
