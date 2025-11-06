const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://eflitnuuhrstddzjtobi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbGl0bnV1aHJzdGRkemp0b2JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MDIzMDMsImV4cCI6MjA3NzQ3ODMwM30.KdNrXy2cUXbW5MLs77cpOQJiX613CoJadwepvGmYTUo';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testBuckets() {
  console.log('Testing bucket access...\n');

  const buckets = ['assets', 'projects', 'posts'];

  for (const bucket of buckets) {
    console.log(`\n--- Testing bucket: ${bucket} ---`);
    
    // Test 1: List files
    console.log('1. Listing files...');
    const { data: files, error: listError } = await supabase.storage
      .from(bucket)
      .list('', { limit: 5 });
    
    if (listError) {
      console.error('❌ List error:', listError.message);
    } else {
      console.log('✅ List success:', files.length, 'files found');
      if (files.length > 0) {
        console.log('   First file:', files[0].name);
      }
    }

    // Test 2: Get public URL
    if (files && files.length > 0) {
      console.log('2. Getting public URL...');
      const { data: urlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(files[0].name);
      console.log('✅ Public URL:', urlData.publicUrl);
    }
  }

  // Test 3: Check bucket existence
  console.log('\n\n--- Checking all buckets ---');
  const { data: allBuckets, error: bucketsError } = await supabase.storage.listBuckets();
  
  if (bucketsError) {
    console.error('❌ Error listing buckets:', bucketsError.message);
  } else {
    console.log('✅ Available buckets:');
    allBuckets.forEach(b => {
      console.log(`   - ${b.name} (public: ${b.public})`);
    });
  }
}

testBuckets().catch(console.error);
