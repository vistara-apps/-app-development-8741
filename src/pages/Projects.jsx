import React, { useState } from 'react'
import { useTask } from '../contexts/TaskContext'
import { Plus, Folder, Calendar, Users } from 'lucide-react'
import ProjectForm from '../components/ProjectForm'
import ProjectCard from '../components/ProjectCard'

const Projects = () => {
  const { projects } = useTask()
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="mt-1 text-sm text-gray-500">
            Organize your tasks by projects and track progress
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <Folder className="h-full w-full" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No projects yet</h3>
          <p className="mt-2 text-gray-500">
            Create your first project to start organizing your tasks.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 btn-primary inline-flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Project
          </button>
        </div>
      )}

      {/* Project Form Modal */}
      {showForm && (
        <ProjectForm onClose={() => setShowForm(false)} />
      )}
    </div>
  )
}

export default Projects