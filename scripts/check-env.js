require('dotenv').config({ path: '.env.local' });

console.log('=== Environment Variables Check ===\n');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('NEXT_PUBLIC_SUPABASE_URL:', url ? '✅ Set' : '❌ Missing');
console.log('Value:', url || 'undefined');

console.log('\nNEXT_PUBLIC_SUPABASE_ANON_KEY:', key ? '✅ Set' : '❌ Missing');
console.log('Value:', key ? `${key.substring(0, 20)}...` : 'undefined');

if (!url || !key) {
  console.log('\n❌ Environment variables are not set correctly!');
  console.log('Make sure .env.local exists and contains the correct values.');
} else {
  console.log('\n✅ Environment variables are set correctly!');
}
