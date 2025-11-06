const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://eflitnuuhrstddzjtobi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbGl0bnV1aHJzdGRkemp0b2JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MDIzMDMsImV4cCI6MjA3NzQ3ODMwM30.KdNrXy2cUXbW5MLs77cpOQJiX613CoJadwepvGmYTUo';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testDatabase() {
  console.log('=== Testing Database Connection ===\n');

  // Test 1: Check projects table
  console.log('1. Testing projects table...');
  const { data: projects, error: projectsError } = await supabase
    .from('projects')
    .select('*')
    .limit(1);

  if (projectsError) {
    console.error('❌ Projects table error:', projectsError.message);
    console.error('   Details:', projectsError.details);
    console.error('   Hint:', projectsError.hint);
  } else {
    console.log('✅ Projects table accessible');
    console.log('   Records found:', projects.length);
  }

  // Test 2: Try to insert a test project
  console.log('\n2. Testing project insert...');
  const testProject = {
    title: 'Test Project',
    slug: 'test-project-' + Date.now(),
    description: 'Test description',
    role: 'Developer',
    tools: ['React', 'Next.js'],
    cover_url: 'https://via.placeholder.com/800x600',
    gallery: [],
    published: false,
    order: 0
  };

  const { data: insertData, error: insertError } = await supabase
    .from('projects')
    .insert([testProject])
    .select();

  if (insertError) {
    console.error('❌ Insert failed:', insertError.message);
    console.error('   Code:', insertError.code);
    console.error('   Details:', insertError.details);
    console.error('   Hint:', insertError.hint);
  } else {
    console.log('✅ Insert successful');
    console.log('   Created project ID:', insertData[0].id);

    // Clean up - delete the test project
    const { error: deleteError } = await supabase
      .from('projects')
      .delete()
      .eq('id', insertData[0].id);

    if (deleteError) {
      console.error('⚠️  Failed to delete test project:', deleteError.message);
    } else {
      console.log('✅ Test project cleaned up');
    }
  }

  // Test 3: Check posts table
  console.log('\n3. Testing posts table...');
  const { data: posts, error: postsError } = await supabase
    .from('posts')
    .select('*')
    .limit(1);

  if (postsError) {
    console.error('❌ Posts table error:', postsError.message);
  } else {
    console.log('✅ Posts table accessible');
  }

  // Test 4: Check contacts table
  console.log('\n4. Testing contacts table...');
  const { data: contacts, error: contactsError } = await supabase
    .from('contacts')
    .select('*')
    .limit(1);

  if (contactsError) {
    console.error('❌ Contacts table error:', contactsError.message);
  } else {
    console.log('✅ Contacts table accessible');
  }

  console.log('\n=== Test Complete ===');
}

testDatabase().catch(console.error);
