'use client';

import { useState, useEffect } from 'react';
import { fetchSettings, updateSetting, type Setting } from '@/lib/supabase';

export default function SettingsManager() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await fetchSettings();
      setSettings(data);
    } catch (error) {
      console.error('Failed to load settings:', error);
      setMessage('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (key: string, value: string) => {
    setSaving(true);
    setMessage('');
    try {
      await updateSetting(key, value);
      setMessage('Settings saved successfully!');
      await loadSettings();
    } catch (error) {
      console.error('Failed to update setting:', error);
      setMessage('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    setSaving(true);
    setMessage('');
    
    try {
      for (const setting of settings) {
        const value = formData.get(setting.key) as string;
        if (value !== setting.value) {
          await updateSetting(setting.key, value);
        }
      }
      setMessage('✅ Settings saved successfully!');
      await loadSettings();
    } catch (error) {
      console.error('Failed to update settings:', error);
      setMessage('❌ Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  const socialSettings = settings.filter(s => s.key.startsWith('social_'));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Site Settings</h2>

      {message && (
        <div className={`mb-4 p-4 rounded ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Social Media Links</h3>
          <div className="space-y-4">
            {socialSettings.map((setting) => (
              <div key={setting.id}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {setting.key.replace('social_', '').charAt(0).toUpperCase() + setting.key.replace('social_', '').slice(1)}
                </label>
                <input
                  type="url"
                  name={setting.key}
                  defaultValue={setting.value}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  placeholder={`https://${setting.key.replace('social_', '')}.com/yourprofile`}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
