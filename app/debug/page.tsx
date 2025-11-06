'use client';

export default function DebugPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Environment Debug</h1>
        
        <div className="space-y-4">
          <div>
            <h2 className="font-semibold">NEXT_PUBLIC_SUPABASE_URL:</h2>
            <p className="font-mono text-sm bg-gray-100 p-2 rounded">
              {url || '❌ NOT SET'}
            </p>
          </div>

          <div>
            <h2 className="font-semibold">NEXT_PUBLIC_SUPABASE_ANON_KEY:</h2>
            <p className="font-mono text-sm bg-gray-100 p-2 rounded break-all">
              {key ? `${key.substring(0, 50)}...` : '❌ NOT SET'}
            </p>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-sm">
              <strong>Note:</strong> If these show as "NOT SET", your .env.local file is not being loaded.
              Make sure to restart the dev server after changing .env.local
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
