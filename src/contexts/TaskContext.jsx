import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import toast from 'react-hot-toast'

const TaskContext = createContext()

export const useTask = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider')
  }
  return context
}

export const TaskProvider = ({ children }) => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      loadUserData()
    }
  }, [user])

  const loadUserData = () => {
    // Load sample data
    const sampleProjects = [
      { id: '1', name: 'Personal Tasks', description: 'Daily personal tasks and reminders', startDate: new Date(), endDate: null },
      { id: '2', name: 'Work Project', description: 'Current work project tasks', startDate: new Date(), endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
    ]

    const sampleTasks = [
      {
        id: '1',
        name: 'Review quarterly goals',
        description: 'Go through Q4 objectives and plan next steps',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        status: 'todo',
        projectId: '2',
        timeSpent: 0,
        userId: user.id
      },
      {
        id: '2',
        name: 'Update resume',
        description: 'Add recent projects and skills',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'in-progress',
        projectId: '1',
        timeSpent: 120,
        userId: user.id
      }
    ]

    setProjects(sampleProjects)
    setTasks(sampleTasks)
  }

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      status: 'todo',
      timeSpent: 0,
      userId: user.id,
      createdAt: new Date()
    }
    setTasks(prev => [...prev, newTask])
    toast.success('Task added successfully!')
  }

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ))
    toast.success('Task updated!')
  }

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
    toast.success('Task deleted!')
  }

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      createdAt: new Date()
    }
    setProjects(prev => [...prev, newProject])
    toast.success('Project created successfully!')
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId ? { ...project, ...updates } : project
    ))
    toast.success('Project updated!')
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.id !== projectId))
    setTasks(prev => prev.filter(task => task.projectId !== projectId))
    toast.success('Project deleted!')
  }

  const getTasksByProject = (projectId) => {
    return tasks.filter(task => task.projectId === projectId)
  }

  const getTaskStats = () => {
    const total = tasks.length
    const completed = tasks.filter(task => task.status === 'done').length
    const inProgress = tasks.filter(task => task.status === 'in-progress').length
    const todo = tasks.filter(task => task.status === 'todo').length
    const overdue = tasks.filter(task => 
      task.status !== 'done' && 
      task.dueDate && 
      new Date(task.dueDate) < new Date()
    ).length

    return { total, completed, inProgress, todo, overdue }
  }

  const value = {
    tasks,
    projects,
    loading,
    addTask,
    updateTask,
    deleteTask,
    addProject,
    updateProject,
    deleteProject,
    getTasksByProject,
    getTaskStats
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}