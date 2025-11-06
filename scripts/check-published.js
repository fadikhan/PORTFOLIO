// Check project published status
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkPublished() {
  console.log('🔍 Checking project published status...\n');
  
  const { data: projects, error } = await supabase
    .from('projects')
    .select('id, title, slug, published')
    .order('order');

  if (error) {
    console.error('❌ Error:', error);
    return;
  }

  projects.forEach((project) => {
    console.log(`Title: ${project.title}`);
    console.log(`Slug: ${project.slug}`);
    console.log(`Published: ${project.published}`);
    console.log('---');
  });
  
  const unpublished = projects.filter(p => !p.published);
  if (unpublished.length > 0) {
    console.log(`\n⚠️  ${unpublished.length} projects are not published`);
  }
}

checkPublished();
