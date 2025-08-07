import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('sharpz_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Simulate API call
      if (email && password) {
        const userData = {
          id: '1',
          name: email.split('@')[0],
          email,
          preferences: {
            productivityStyle: 'balanced'
          }
        }
        setUser(userData)
        localStorage.setItem('sharpz_user', JSON.stringify(userData))
        toast.success('Welcome to Sharpz!')
        return true
      }
      throw new Error('Invalid credentials')
    } catch (error) {
      toast.error(error.message)
      return false
    }
  }

  const signup = async (name, email, password) => {
    try {
      // Simulate API call
      if (name && email && password) {
        const userData = {
          id: Date.now().toString(),
          name,
          email,
          preferences: {
            productivityStyle: 'balanced'
          }
        }
        setUser(userData)
        localStorage.setItem('sharpz_user', JSON.stringify(userData))
        toast.success('Account created successfully!')
        return true
      }
      throw new Error('Please fill all fields')
    } catch (error) {
      toast.error(error.message)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('sharpz_user')
    toast.success('Logged out successfully')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}