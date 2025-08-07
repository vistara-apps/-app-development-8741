import React, { useState } from 'react'
import { useTask } from '../contexts/TaskContext'
import { useAuth } from '../contexts/AuthContext'
import { Bot, Send, Lightbulb, TrendingUp, Target } from 'lucide-react'
import OpenAI from 'openai'
import toast from 'react-hot-toast'

const AICoach = () => {
  const { user } = useAuth()
  const { tasks, projects, getTaskStats } = useTask()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: `Hello ${user?.name}! I'm your AI productivity coach. I can help you optimize your workflow, manage your time better, and provide personalized recommendations based on your task data. What would you like to discuss today?`
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const stats = getTaskStats()

  const generateTaskSummary = () => {
    return `
    Current Task Summary:
    - Total tasks: ${stats.total}
    - Completed: ${stats.completed}
    - In Progress: ${stats.inProgress}
    - Todo: ${stats.todo}
    - Overdue: ${stats.overdue}
    - Active projects: ${projects.length}
    
    Recent tasks: ${tasks.slice(0, 3).map(task => `${task.name} (${task.status})`).join(', ')}
    `
  }

  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      const systemPrompt = `You are a helpful AI productivity coach for a task management app called Sharpz. 
      You help users optimize their workflows, manage time better, and provide personalized recommendations.
      
      User's current task data:
      ${generateTaskSummary()}
      
      Provide helpful, actionable advice that's specific to their situation. Keep responses concise and practical.
      Focus on productivity tips, time management, prioritization, and workflow optimization.`

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: inputMessage }
        ],
        max_tokens: 500,
        temperature: 0.7
      })

      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response. Please try again."
      }

      setMessages(prev => [...prev, aiResponse])
    } catch (error) {
      console.error('Error generating AI response:', error)
      toast.error('Failed to get AI response. Please try again.')
      
      const errorResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment."
      }
      
      setMessages(prev => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const quickPrompts = [
    {
      icon: Lightbulb,
      title: "Productivity Tips",
      prompt: "Give me 3 productivity tips based on my current tasks"
    },
    {
      icon: TrendingUp,
      title: "Workflow Analysis",
      prompt: "Analyze my current workflow and suggest improvements"
    },
    {
      icon: Target,
      title: "Priority Guidance",
      prompt: "Help me prioritize my current tasks"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Productivity Coach</h1>
        <p className="mt-1 text-sm text-gray-500">
          Get personalized recommendations to boost your productivity
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <div className="card h-96 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map(message => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user' 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    {message.type === 'ai' && (
                      <div className="flex items-center mb-2">
                        <Bot className="h-4 w-4 mr-2" />
                        <span className="text-sm font-medium">AI Coach</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                    <div className="flex items-center">
                      <Bot className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">AI Coach</span>
                    </div>
                    <div className="flex items-center mt-2">
                      <div className="animate-pulse flex space-x-1">
                        <div className="rounded-full bg-gray-400 h-2 w-2"></div>
                        <div className="rounded-full bg-gray-400 h-2 w-2"></div>
                        <div className="rounded-full bg-gray-400 h-2 w-2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about productivity..."
                className="flex-1 input-field"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="btn-primary px-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          {/* Quick Prompts */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Insights</h3>
            <div className="space-y-3">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(prompt.prompt)}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center">
                    <prompt.icon className="h-5 w-5 text-primary-600 mr-3" />
                    <span className="text-sm font-medium text-gray-900">{prompt.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Current Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Tasks:</span>
                <span className="font-medium">{stats.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Completed:</span>
                <span className="font-medium text-green-600">{stats.completed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">In Progress:</span>
                <span className="font-medium text-blue-600">{stats.inProgress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Todo:</span>
                <span className="font-medium text-yellow-600">{stats.todo}</span>
              </div>
              {stats.overdue > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Overdue:</span>
                  <span className="font-medium text-red-600">{stats.overdue}</span>
                </div>
              )}
            </div>
          </div>

          {/* AI Tips */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pro Tips</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="p-3 bg-blue-50 rounded-lg">
                💡 Break large tasks into smaller, manageable chunks
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                🎯 Focus on completing tasks before starting new ones
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                ⏰ Use time tracking to understand your productivity patterns
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AICoach