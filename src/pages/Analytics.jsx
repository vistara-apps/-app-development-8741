import React from 'react'
import { useTask } from '../contexts/TaskContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Clock, Target, CheckCircle } from 'lucide-react'

const Analytics = () => {
  const { tasks, projects, getTaskStats } = useTask()
  const stats = getTaskStats()

  // Prepare data for charts
  const statusData = [
    { name: 'Todo', value: stats.todo, color: '#fbbf24' },
    { name: 'In Progress', value: stats.inProgress, color: '#3b82f6' },
    { name: 'Completed', value: stats.completed, color: '#10b981' }
  ]

  const projectData = projects.map(project => {
    const projectTasks = tasks.filter(task => task.projectId === project.id)
    const completed = projectTasks.filter(task => task.status === 'done').length
    return {
      name: project.name,
      total: projectTasks.length,
      completed,
      pending: projectTasks.length - completed
    }
  })

  // Weekly productivity data (mock data for demo)
  const weeklyData = [
    { day: 'Mon', completed: 3, created: 5 },
    { day: 'Tue', completed: 7, created: 4 },
    { day: 'Wed', completed: 5, created: 6 },
    { day: 'Thu', completed: 8, created: 3 },
    { day: 'Fri', completed: 6, created: 7 },
    { day: 'Sat', completed: 4, created: 2 },
    { day: 'Sun', completed: 2, created: 1 }
  ]

  const totalTimeSpent = tasks.reduce((total, task) => total + task.timeSpent, 0)
  const avgTimePerTask = tasks.length > 0 ? Math.round(totalTimeSpent / tasks.length) : 0
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track your productivity and identify patterns in your work
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completion Rate</p>
              <p className="text-2xl font-semibold text-gray-900">{completionRate}%</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Time</p>
              <p className="text-2xl font-semibold text-gray-900">
                {Math.floor(totalTimeSpent / 60)}h {totalTimeSpent % 60}m
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg Time/Task</p>
              <p className="text-2xl font-semibold text-gray-900">
                {Math.floor(avgTimePerTask / 60)}h {avgTimePerTask % 60}m
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Target className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Projects</p>
              <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Productivity */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Productivity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Completed"
                />
                <Line 
                  type="monotone" 
                  dataKey="created" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Created"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Project Progress */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Progress</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" stackId="a" fill="#10b981" name="Completed" />
              <Bar dataKey="pending" stackId="a" fill="#fbbf24" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Productivity Insights</h3>
        <div className="space-y-4">
          {completionRate >= 80 && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-800">
                🎉 <strong>Excellent productivity!</strong> You're completing {completionRate}% of your tasks.
              </p>
            </div>
          )}
          
          {stats.overdue > 0 && (
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <p className="text-red-800">
                ⚠️ <strong>Attention needed:</strong> You have {stats.overdue} overdue task{stats.overdue > 1 ? 's' : ''}. Consider reviewing your priorities.
              </p>
            </div>
          )}
          
          {stats.inProgress > stats.todo * 1.5 && (
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800">
                💡 <strong>Focus tip:</strong> You have many tasks in progress. Consider focusing on completing current tasks before starting new ones.
              </p>
            </div>
          )}
          
          {totalTimeSpent > 0 && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-800">
                📊 <strong>Time tracking:</strong> You've logged {Math.floor(totalTimeSpent / 60)} hours and {totalTimeSpent % 60} minutes of focused work time.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Analytics