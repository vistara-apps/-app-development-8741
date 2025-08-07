import React, { useState } from 'react'
import { useTask } from '../contexts/TaskContext'
import { Calendar, Clock, Edit, Trash2, Play, Pause, CheckCircle } from 'lucide-react'
import { format, isToday, isTomorrow, isPast } from 'date-fns'
import TaskForm from './TaskForm'

const TaskCard = ({ task }) => {
  const { updateTask, deleteTask, projects } = useTask()
  const [showEditForm, setShowEditForm] = useState(false)
  const [isTracking, setIsTracking] = useState(false)

  const project = projects.find(p => p.id === task.projectId)

  const formatDueDate = (date) => {
    if (!date) return null
    const dueDate = new Date(date)
    if (isToday(dueDate)) return 'Today'
    if (isTomorrow(dueDate)) return 'Tomorrow'
    return format(dueDate, 'MMM d, yyyy')
  }

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'done'

  const handleStatusChange = (newStatus) => {
    updateTask(task.id, { 
      status: newStatus,
      completedAt: newStatus === 'done' ? new Date() : null
    })
  }

  const handleTimeTracking = () => {
    if (isTracking) {
      // Stop tracking - in a real app, you'd calculate actual time
      updateTask(task.id, { timeSpent: task.timeSpent + 30 })
    }
    setIsTracking(!isTracking)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'done':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <>
      <div className={`card ${task.status === 'done' ? 'opacity-75' : ''} ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className={`font-semibold text-gray-900 ${task.status === 'done' ? 'line-through' : ''}`}>
              {task.name}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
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
              onClick={() => deleteTask(task.id)}
              className="text-gray-400 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {/* Project and Due Date */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">{project?.name}</span>
            {task.dueDate && (
              <div className={`flex items-center ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
                <Calendar className="h-4 w-4 mr-1" />
                {formatDueDate(task.dueDate)}
              </div>
            )}
          </div>

          {/* Status */}
          <div className="flex items-center justify-between">
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className={`text-xs font-medium px-2 py-1 rounded-full border ${getStatusColor(task.status)}`}
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            {/* Time Tracking */}
            <div className="flex items-center space-x-2">
              {task.timeSpent > 0 && (
                <span className="text-xs text-gray-500 flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {Math.floor(task.timeSpent / 60)}h {task.timeSpent % 60}m
                </span>
              )}
              
              {task.status !== 'done' && (
                <button
                  onClick={handleTimeTracking}
                  className={`p-1 rounded ${isTracking ? 'text-red-600' : 'text-green-600'} hover:bg-gray-100`}
                >
                  {isTracking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex space-x-2 pt-2 border-t border-gray-100">
            {task.status !== 'done' && (
              <button
                onClick={() => handleStatusChange('done')}
                className="flex-1 btn-primary text-sm py-1 flex items-center justify-center"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Complete
              </button>
            )}
            
            {task.status === 'todo' && (
              <button
                onClick={() => handleStatusChange('in-progress')}
                className="flex-1 btn-secondary text-sm py-1 flex items-center justify-center"
              >
                <Play className="h-4 w-4 mr-1" />
                Start
              </button>
            )}
          </div>
        </div>
      </div>

      {showEditForm && (
        <TaskForm
          task={task}
          onClose={() => setShowEditForm(false)}
        />
      )}
    </>
  )
}

export default TaskCard