'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Project, Post } from '@/lib/supabase';
import ProjectsManager from '@/components/admin/ProjectsManager';
import PostsManager from '@/components/admin/PostsManager';
import ContactsViewer from '@/components/admin/ContactsViewer';
import AssetsManager from '@/components/admin/AssetsManager';
import SettingsManager from '@/components/admin/SettingsManager';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'projects' | 'posts' | 'contacts' | 'assets' | 'settings'>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load projects
      const { data: projectsData } = await supabase
        .from('projects')
        .select('*')
        .order('order', { ascending: true });
      
      // Load posts
      const { data: postsData } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      setProjects(projectsData || []);
      setPosts(postsData || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'projects', label: 'Projects', count: projects.length },
    { id: 'posts', label: 'Blog Posts', count: posts.length },
    { id: 'contacts', label: 'Contact Messages', count: 0 },
    { id: 'assets', label: 'Assets Manager', count: 0 },
    { id: 'settings', label: 'Settings', count: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Manage your portfolio content</p>
            </div>
            <a
              href="/"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              ← Back to Site
            </a>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-gray-900 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-2 py-0.5 px-2 rounded-full bg-gray-100 text-gray-600 text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <>
            {activeTab === 'projects' && (
              <ProjectsManager projects={projects} onUpdate={loadData} />
            )}
            {activeTab === 'posts' && (
              <PostsManager posts={posts} onUpdate={loadData} />
            )}
            {activeTab === 'contacts' && (
              <ContactsViewer />
            )}
            {activeTab === 'assets' && (
              <AssetsManager />
            )}
            {activeTab === 'settings' && (
              <SettingsManager />
            )}
          </>
        )}
      </main>
    </div>
  );
}
