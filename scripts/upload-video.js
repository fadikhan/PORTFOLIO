// Script to upload video to Supabase Storage
// Usage: node scripts/upload-video.js path/to/your/video.mp4

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables');
  console.error('Make sure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function uploadVideo(filePath) {
  try {
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    // Get file info
    const fileName = path.basename(filePath);
    const fileStats = fs.statSync(filePath);
    const fileSizeMB = (fileStats.size / (1024 * 1024)).toFixed(2);

    console.log(`📹 Uploading video: ${fileName}`);
    console.log(`📊 File size: ${fileSizeMB} MB`);

    // Read video file
    const videoFile = fs.readFileSync(filePath);

    // Upload to Supabase
    console.log('⏳ Uploading to Supabase...');
    const { data, error } = await supabase.storage
      .from('assets')
      .upload(`videos/${fileName}`, videoFile, {
        contentType: 'video/mp4',
        cacheControl: '3600',
        upsert: true, // Overwrite if exists
      });

    if (error) throw error;

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('assets').getPublicUrl(`videos/${fileName}`);

    console.log('\n✅ Video uploaded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📹 Public URL:');
    console.log(publicUrl);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n📝 Next steps:');
    console.log('1. Copy the URL above');
    console.log('2. Update components/Hero.tsx:');
    console.log(`   <source src="${publicUrl}" type="video/mp4" />`);
    console.log('\n💡 Or add to .env.local:');
    console.log(`   NEXT_PUBLIC_HERO_VIDEO_URL=${publicUrl}`);
    console.log('\n   Then use in Hero.tsx:');
    console.log('   <source src={process.env.NEXT_PUBLIC_HERO_VIDEO_URL} type="video/mp4" />');
  } catch (error) {
    console.error('\n❌ Upload failed:', error.message);
    console.error('\n🔍 Troubleshooting:');
    console.error('1. Make sure the "assets" bucket exists in Supabase Storage');
    console.error('2. Ensure the bucket is set to public');
    console.error('3. Check that storage policies allow public read access');
    console.error('4. Verify your Supabase credentials in .env.local');
    process.exit(1);
  }
}

// Get file path from command line argument
const videoPath = process.argv[2];

if (!videoPath) {
  console.error('❌ Please provide a video file path');
  console.error('\nUsage:');
  console.error('  node scripts/upload-video.js path/to/your/video.mp4');
  console.error('\nExample:');
  console.error('  node scripts/upload-video.js ./hero-video.mp4');
  process.exit(1);
}

uploadVideo(videoPath);
