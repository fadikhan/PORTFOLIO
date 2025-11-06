const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://eflitnuuhrstddzjtobi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbGl0bnV1aHJzdGRkemp0b2JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MDIzMDMsImV4cCI6MjA3NzQ3ODMwM30.KdNrXy2cUXbW5MLs77cpOQJiX613CoJadwepvGmYTUo';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function detailedTest() {
  console.log('=== DETAILED BUCKET TEST ===\n');

  const buckets = ['assets', 'projects', 'posts'];

  for (const bucketName of buckets) {
    console.log(`\n--- Testing: ${bucketName} ---`);
    
    // Test 1: Try to list files
    const { data: files, error: listError } = await supabase.storage
      .from(bucketName)
      .list('', { limit: 1 });
    
    if (listError) {
      console.error('❌ BUCKET DOES NOT EXIST OR NO ACCESS');
      console.error('   Error:', listError.message);
      console.error('   Status:', listError.statusCode);
      continue;
    }
    
    console.log('✅ Bucket exists and is accessible');
    console.log('   Files found:', files.length);
    
    // Test 2: Try to upload a test file
    console.log('\n   Testing upload...');
    const testContent = new Blob(['test'], { type: 'text/plain' });
    const testFileName = `test-${Date.now()}.txt`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(testFileName, testContent);
    
    if (uploadError) {
      console.error('   ❌ Upload failed:', uploadError.message);
    } else {
      console.log('   ✅ Upload successful');
      
      // Test 3: Get public URL
      const { data: urlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(testFileName);
      
      console.log('   ✅ Public URL:', urlData.publicUrl);
      
      // Test 4: Delete test file
      const { error: deleteError } = await supabase.storage
        .from(bucketName)
        .remove([testFileName]);
      
      if (deleteError) {
        console.error('   ❌ Delete failed:', deleteError.message);
      } else {
        console.log('   ✅ Delete successful');
      }
    }
  }
  
  console.log('\n\n=== SUMMARY ===');
  console.log('If all tests passed, your buckets are set up correctly!');
  console.log('If uploads failed, you need to add policies for INSERT operations.');
}

detailedTest().catch(console.error);
