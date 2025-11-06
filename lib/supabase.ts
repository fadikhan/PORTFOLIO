import { createClient } from '@supabase/supabase-js';

// Supabase client wrapper - singleton pattern for optimal performance
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Debug logging (remove in production)
if (typeof window !== 'undefined') {
  console.log('Supabase URL:', supabaseUrl);
  console.log('Supabase Key:', supabaseAnonKey ? 'Set' : 'Missing');
}

// Create client - use placeholders only if env vars are truly missing
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

// Database types for type safety
export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  role: string;
  tools: string[];
  cover_url: string;
  gallery: string[];
  published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  cover_url: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

// Helper functions for common operations
export const fetchProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .order('order', { ascending: true });

  if (error) throw error;
  return data as Project[];
};

export const fetchProjectBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (error) throw error;
  return data as Project;
};

export const fetchPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Post[];
};

export const fetchPostBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (error) throw error;
  return data as Post;
};

export const submitContact = async (contact: Omit<Contact, 'id' | 'created_at'>) => {
  const { data, error } = await supabase.from('contacts').insert([contact]).select();

  if (error) throw error;
  return data;
};

// Storage helpers for uploading and retrieving images
export const uploadImage = async (bucket: string, path: string, file: File) => {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (error) throw error;
  return data;
};

export const getPublicUrl = (bucket: string, path: string) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

// Generate signed URL for private assets (if needed)
export const getSignedUrl = async (bucket: string, path: string, expiresIn = 3600) => {
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, expiresIn);

  if (error) throw error;
  return data.signedUrl;
};

// Settings type
export type Setting = {
  id: string;
  key: string;
  value: string;
  created_at: string;
  updated_at: string;
};

// Fetch all settings
export const fetchSettings = async () => {
  const { data, error } = await supabase
    .from('settings')
    .select('*');

  if (error) throw error;
  return data as Setting[];
};

// Fetch a single setting by key
export const fetchSetting = async (key: string) => {
  const { data, error } = await supabase
    .from('settings')
    .select('value')
    .eq('key', key)
    .single();

  if (error) throw error;
  return data.value;
};

// Update a setting
export const updateSetting = async (key: string, value: string) => {
  const { data, error } = await supabase
    .from('settings')
    .update({ value, updated_at: new Date().toISOString() })
    .eq('key', key)
    .select();

  if (error) throw error;
  return data;
};
