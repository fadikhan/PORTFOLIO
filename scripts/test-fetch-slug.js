// Test fetching a project by slug
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function testFetch() {
  const testSlug = 'documentary';
  
  console.log(`🔍 Testing fetch for slug: "${testSlug}"\n`);
  
  // Test the exact query used in the app
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', testSlug)
    .eq('published', true)
    .single();

  if (error) {
    console.error('❌ Error:', error);
  } else {
    console.log('✅ Success! Found project:');
    console.log(`  Title: ${data.title}`);
    console.log(`  Slug: ${data.slug}`);
    console.log(`  Published: ${data.published}`);
  }
  
  // Also test without .single()
  console.log('\n🔍 Testing without .single()...\n');
  const { data: data2, error: error2 } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', testSlug)
    .eq('published', true);

  if (error2) {
    console.error('❌ Error:', error2);
  } else {
    console.log(`✅ Found ${data2.length} project(s)`);
    if (data2.length > 0) {
      console.log(`  First result: ${data2[0].title}`);
    }
  }
}

testFetch();
