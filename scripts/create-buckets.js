const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://eflitnuuhrstddzjtobi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbGl0bnV1aHJzdGRkemp0b2JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MDIzMDMsImV4cCI6MjA3NzQ3ODMwM30.KdNrXy2cUXbW5MLs77cpOQJiX613CoJadwepvGmYTUo';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createBuckets() {
  console.log('Creating storage buckets...\n');

  const buckets = [
    { name: 'assets', public: true },
    { name: 'projects', public: true },
    { name: 'posts', public: true }
  ];

  for (const bucket of buckets) {
    console.log(`Creating bucket: ${bucket.name}...`);
    
    const { data, error } = await supabase.storage.createBucket(bucket.name, {
      public: bucket.public,
      fileSizeLimit: 52428800, // 50MB
      allowedMimeTypes: ['image/*', 'video/*']
    });

    if (error) {
      if (error.message.includes('already exists')) {
        console.log(`✅ Bucket "${bucket.name}" already exists`);
      } else {
        console.error(`❌ Error creating "${bucket.name}":`, error.message);
      }
    } else {
      console.log(`✅ Created bucket "${bucket.name}"`);
    }
  }

  console.log('\n--- Verifying buckets ---');
  const { data: allBuckets, error: listError } = await supabase.storage.listBuckets();
  
  if (listError) {
    console.error('❌ Error listing buckets:', listError.message);
  } else {
    console.log('Available buckets:');
    allBuckets.forEach(b => {
      console.log(`   - ${b.name} (public: ${b.public})`);
    });
  }
}

createBuckets().catch(console.error);
