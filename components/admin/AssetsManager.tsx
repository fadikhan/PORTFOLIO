'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Asset {
  name: string;
  url: string;
  size: number;
  type: string;
  created_at: string;
}

export default function AssetsManager() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedBucket, setSelectedBucket] = useState<'projects' | 'posts' | 'assets'>('assets');
  const [filter, setFilter] = useState<'all' | 'images' | 'videos' | 'other'>('all');

  useEffect(() => {
    loadAssets();
  }, [selectedBucket]);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.storage.from(selectedBucket).list('', {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' },
      });

      if (error) {
        console.error('Storage error:', error);
        throw error;
      }

      const assetsWithUrls = (data || []).map((file) => {
        const { data: { publicUrl } } = supabase.storage
          .from(selectedBucket)
          .getPublicUrl(file.name);

        return {
          name: file.name,
          url: publicUrl,
          size: file.metadata?.size || 0,
          type: file.metadata?.mimetype || 'unknown',
          created_at: file.created_at || '',
        };
      });

      setAssets(assetsWithUrls);
    } catch (error: any) {
      console.error('Error loading assets:', error);
      // Don't show alert on initial load if bucket is just empty
      if (error?.statusCode !== 404) {
        alert(`Failed to load assets from "${selectedBucket}": ${error?.message || 'Unknown error'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      let successCount = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${i}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error } = await supabase.storage
          .from(selectedBucket)
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (error) {
          console.error(`Failed to upload ${file.name}:`, error);
        } else {
          successCount++;
        }
      }

      alert(`${successCount} file(s) uploaded successfully!`);
      loadAssets();
    } catch (error) {
      console.error('Error uploading files:', error);
      alert('Failed to upload files');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (fileName: string) => {
    if (!confirm(`Delete ${fileName}?`)) return;

    try {
      const { error } = await supabase.storage.from(selectedBucket).remove([fileName]);
      if (error) throw error;
      alert('File deleted successfully!');
      loadAssets();
    } catch (error) {
      console.error('Error deleting file:', error);
      alert('Failed to delete file');
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('URL copied to clipboard!');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileType = (type: string) => {
    if (type.startsWith('image/')) return 'images';
    if (type.startsWith('video/')) return 'videos';
    return 'other';
  };

  const filteredAssets = assets.filter((asset) => {
    if (filter === 'all') return true;
    return getFileType(asset.type) === filter;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Assets Manager</h2>
          <p className="text-sm text-gray-600">Upload and manage images, videos, and files</p>
        </div>
        <label className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium cursor-pointer">
          {uploading ? 'Uploading...' : '📤 Upload Files'}
          <input
            type="file"
            multiple
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        {/* Bucket Selector */}
        <div className="flex gap-2">
          <span className="text-sm font-medium text-gray-700 self-center">Bucket:</span>
          {(['assets', 'projects', 'posts'] as const).map((bucket) => (
            <button
              key={bucket}
              onClick={() => setSelectedBucket(bucket)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedBucket === bucket
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {bucket}
            </button>
          ))}
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 ml-auto">
          <span className="text-sm font-medium text-gray-700 self-center">Filter:</span>
          {(['all', 'images', 'videos', 'other'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors capitalize ${
                filter === type
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Assets Grid */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading assets...</div>
        ) : filteredAssets.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No assets found. Upload files to get started.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {filteredAssets.map((asset) => (
              <div
                key={asset.name}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Preview */}
                <div className="aspect-video bg-gray-100 relative">
                  {asset.type.startsWith('image/') ? (
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-full object-cover"
                    />
                  ) : asset.type.startsWith('video/') ? (
                    <video
                      src={asset.url}
                      className="w-full h-full object-cover"
                      controls={false}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <p className="text-xs font-medium text-gray-900 truncate mb-1" title={asset.name}>
                    {asset.name}
                  </p>
                  <p className="text-xs text-gray-500 mb-3">{formatFileSize(asset.size)}</p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(asset.url)}
                      className="flex-1 px-2 py-1 text-xs bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
                    >
                      Copy URL
                    </button>
                    <button
                      onClick={() => handleDelete(asset.name)}
                      className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredAssets.length} of {assets.length} assets
      </div>
    </div>
  );
}
