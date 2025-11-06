'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Project } from '@/lib/supabase';
import ProjectForm from './ProjectForm';

interface ProjectsManagerProps {
  projects: Project[];
  onUpdate: () => void;
}

export default function ProjectsManager({ projects, onUpdate }: ProjectsManagerProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      alert('Project deleted successfully!');
      onUpdate();
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project');
    }
  };

  const handleTogglePublish = async (project: Project) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update({ published: !project.published })
        .eq('id', project.id);
      
      if (error) throw error;
      onUpdate();
    } catch (error) {
      console.error('Error updating project:', error);
      alert('Failed to update project');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Projects</h2>
        <button
          onClick={() => {
            setEditingProject(null);
            setIsFormOpen(true);
          }}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
        >
          + Add Project
        </button>
      </div>

      {/* Projects List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {projects.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No projects yet. Click "Add Project" to create one.
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {projects.map((project) => (
              <div key={project.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          project.published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {project.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{project.role}</p>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleTogglePublish(project)}
                      className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                    >
                      {project.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      onClick={() => {
                        setEditingProject(project);
                        setIsFormOpen(true);
                      }}
                      className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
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

      {/* Form Modal */}
      {isFormOpen && (
        <ProjectForm
          project={editingProject}
          onClose={() => {
            setIsFormOpen(false);
            setEditingProject(null);
          }}
          onSuccess={() => {
            setIsFormOpen(false);
            setEditingProject(null);
            onUpdate();
          }}
        />
      )}
    </div>
  );
}
