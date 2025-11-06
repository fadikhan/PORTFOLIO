// Fix project slugs to be URL-friendly
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Convert title to URL-friendly slug
function titleToSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-'); // Replace multiple hyphens with single hyphen
}

async function fixSlugs() {
  console.log('🔧 Fixing project slugs...\n');
  
  const { data: projects, error } = await supabase
    .from('projects')
    .select('id, title, slug');

  if (error) {
    console.error('❌ Error fetching projects:', error);
    return;
  }

  for (const project of projects) {
    const newSlug = titleToSlug(project.title);
    
    if (project.slug !== newSlug) {
      console.log(`Updating: "${project.title}"`);
      console.log(`  Old slug: "${project.slug}"`);
      console.log(`  New slug: "${newSlug}"`);
      
      const { error: updateError } = await supabase
        .from('projects')
        .update({ slug: newSlug })
        .eq('id', project.id);

      if (updateError) {
        console.error(`  ❌ Error updating: ${updateError.message}`);
      } else {
        console.log(`  ✅ Updated successfully`);
      }
      console.log('---');
    }
  }

  console.log('\n✨ Slug fix complete!');
}

fixSlugs();
