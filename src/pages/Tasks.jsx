import React, { useState } from 'react'
import { useTask } from '../contexts/TaskContext'
import { Plus, Search, Filter, Calendar, Clock } from 'lucide-react'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import { format } from 'date-fns'

const Tasks = () => {
  const { tasks, projects } = useTask()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterProject, setFilterProject] = useState('all')

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    const matchesProject = filterProject === 'all' || task.projectId === filterProject
    
    return matchesSearch && matchesStatus && matchesProject
  })

  const statusCounts = {
    all: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your tasks in one place
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              className="input-field pl-10 appearance-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status ({statusCounts.all})</option>
              <option value="todo">Todo ({statusCounts.todo})</option>
              <option value="in-progress">In Progress ({statusCounts['in-progress']})</option>
              <option value="done">Done ({statusCounts.done})</option>
            </select>
          </div>

          {/* Project Filter */}
          <div>
            <select
              className="input-field appearance-none"
              value={filterProject}
              onChange={(e) => setFilterProject(e.target.value)}
            >
              <option value="all">All Projects</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <Calendar className="h-full w-full" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No tasks found</h3>
          <p className="mt-2 text-gray-500">
            {searchTerm || filterStatus !== 'all' || filterProject !== 'all'
              ? 'Try adjusting your filters or search term.'
              : "Get started by creating your first task."}
          </p>
          {(!searchTerm && filterStatus === 'all' && filterProject === 'all') && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 btn-primary inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </button>
          )}
        </div>
      )}

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default Tasks