import React, { useState } from 'react'
import { useTask } from '../contexts/TaskContext'
import { Calendar, Edit, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'
import ProjectForm from './ProjectForm'

const ProjectCard = ({ project }) => {
  const { getTasksByProject, deleteProject } = useTask()
  const [showEditForm, setShowEditForm] = useState(false)
  
  const projectTasks = getTasksByProject(project.id)
  const completedTasks = projectTasks.filter(task => task.status === 'done').length
  const totalTasks = projectTasks.length
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project? All associated tasks will also be deleted.')) {
      deleteProject(project.id)
    }
  }

  return (
    <>
      <div className="card hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg">{project.name}</h3>
            {project.description && (
              <p className="text-sm text-gray-600 mt-1">{project.description}</p>
            )}
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <button
              onClick={() => setShowEditForm(true)}
              className="text-gray-400 hover:text-gray-600"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={handleDelete}
              className="text-gray-400 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full mx-auto mb-1">
              <CheckCircle className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-sm font-medium text-gray-900">{totalTasks}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mx-auto mb-1">
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-sm font-medium text-gray-900">{completedTasks}</div>
            <div className="text-xs text-gray-500">Done</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-yellow-100 rounded-full mx-auto mb-1">
              <Clock className="h-4 w-4 text-yellow-600" />
            </div>
            <div className="text-sm font-medium text-gray-900">{totalTasks - completedTasks}</div>
            <div className="text-xs text-gray-500">Pending</div>
          </div>
        </div>

        {/* Dates */}
        <div className="text-sm text-gray-500 space-y-1">
          {project.startDate && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Started: {format(new Date(project.startDate), 'MMM d, yyyy')}
            </div>
          )}
          {project.endDate && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Due: {format(new Date(project.endDate), 'MMM d, yyyy')}
            </div>
          )}
        </div>
      </div>

      {showEditForm && (
        <ProjectForm
          project={project}
          onClose={() => setShowEditForm(false)}
        />
      )}
    </>
  )
}

export default ProjectCard