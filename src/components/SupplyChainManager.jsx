import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Calendar,
  User,
  Mail,
  Phone,
  Star,
  Edit,
  Trash2,
  Eye
} from 'lucide-react'

const SupplyChainManager = ({ project, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('tasks')
  const [searchTerm, setSearchTerm] = useState('')

  const tasks = [
    {
      id: 1,
      title: "Edit product demo sequence",
      description: "Create engaging 30-second product demonstration",
      assignee: "Sarah Wilson",
      assigneeType: "team",
      status: "In Progress",
      priority: "High",
      dueDate: "2024-01-25",
      progress: 65,
      type: "editing"
    },
    {
      id: 2,
      title: "Source stock footage for intro",
      description: "Find high-quality cityscape footage for opening scene",
      assignee: "VideoStock Pro",
      assigneeType: "vendor",
      status: "Pending",
      priority: "Medium",
      dueDate: "2024-01-22",
      progress: 0,
      type: "sourcing"
    },
    {
      id: 3,
      title: "Create motion graphics",
      description: "Design animated logo and transitions",
      assignee: "Mike Chen",
      assigneeType: "team",
      status: "Complete",
      priority: "High",
      dueDate: "2024-01-20",
      progress: 100,
      type: "design"
    },
    {
      id: 4,
      title: "Voice recording session",
      description: "Professional voice-over for narration",
      assignee: "Voice Talent Plus",
      assigneeType: "vendor",
      status: "Scheduled",
      priority: "High",
      dueDate: "2024-01-24",
      progress: 25,
      type: "recording"
    }
  ]

  const vendors = [
    {
      id: 1,
      name: "VideoStock Pro",
      serviceType: "Stock Footage",
      contactEmail: "orders@videostockpro.com",
      contactPhone: "+1 (555) 123-4567",
      rating: 4.8,
      projectsCompleted: 23,
      avgResponseTime: "2 hours",
      currentTasks: 2,
      status: "Active"
    },
    {
      id: 2,
      name: "Voice Talent Plus",
      serviceType: "Voice Over",
      contactEmail: "talent@voicetalentplus.com",
      contactPhone: "+1 (555) 987-6543",
      rating: 4.9,
      projectsCompleted: 45,
      avgResponseTime: "1 hour",
      currentTasks: 1,
      status: "Active"
    },
    {
      id: 3,
      name: "Music Masters",
      serviceType: "Audio Production",
      contactEmail: "hello@musicmasters.com",
      contactPhone: "+1 (555) 456-7890",
      rating: 4.7,
      projectsCompleted: 18,
      avgResponseTime: "4 hours",
      currentTasks: 0,
      status: "Available"
    }
  ]

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Wilson",
      role: "Video Editor",
      email: "sarah@company.com",
      currentTasks: 3,
      completedTasks: 15,
      availability: "Available",
      skillRating: 4.8
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Motion Designer",
      email: "mike@company.com",
      currentTasks: 2,
      completedTasks: 22,
      availability: "Busy",
      skillRating: 4.9
    },
    {
      id: 3,
      name: "Lisa Rodriguez",
      role: "Project Manager",
      email: "lisa@company.com",
      currentTasks: 5,
      completedTasks: 38,
      availability: "Available",
      skillRating: 4.7
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Complete': return 'text-green-400 bg-green-400/10'
      case 'In Progress': return 'text-blue-400 bg-blue-400/10'
      case 'Scheduled': return 'text-purple-400 bg-purple-400/10'
      case 'Pending': return 'text-orange-400 bg-orange-400/10'
      default: return 'text-gray-400 bg-gray-400/10'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-400'
      case 'Medium': return 'text-yellow-400'
      case 'Low': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Supply Chain Management</h1>
          <p className="text-text-secondary">
            {project ? `Managing: ${project.name}` : 'Coordinate tasks, team members, and vendors'}
          </p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="card p-4">
        <div className="flex space-x-4 overflow-x-auto">
          {[
            { id: 'tasks', name: 'Tasks', count: tasks.length },
            { id: 'team', name: 'Team', count: teamMembers.length },
            { id: 'vendors', name: 'Vendors', count: vendors.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-border'
              }`}
            >
              <span>{tab.name}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-white/20' : 'bg-border'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
            />
          </div>
          <button className="p-2 bg-bg border border-border rounded-lg hover:border-primary transition-colors">
            <Filter className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="card p-6 hover:border-primary transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-text-primary">{task.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                      <span className={`text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-text-secondary text-sm mb-3">{task.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <User className="w-4 h-4" />
                      <span>{task.assignee}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        task.assigneeType === 'team' ? 'bg-blue-400/10 text-blue-400' : 'bg-purple-400/10 text-purple-400'
                      }`}>
                        {task.assigneeType}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <Calendar className="w-4 h-4" />
                      <span>Due {task.dueDate}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <Clock className="w-4 h-4" />
                      <span>{task.progress}% complete</span>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="w-full h-2 bg-border rounded-full">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-border rounded-lg transition-colors">
                    <Eye className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="p-2 hover:bg-border rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="p-2 hover:bg-border rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'team' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{member.name}</h3>
                  <p className="text-sm text-text-secondary">{member.role}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Availability</span>
                  <span className={`text-sm font-medium ${
                    member.availability === 'Available' ? 'text-green-400' : 'text-orange-400'
                  }`}>
                    {member.availability}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Current Tasks</span>
                  <span className="text-sm font-medium text-text-primary">{member.currentTasks}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Completed</span>
                  <span className="text-sm font-medium text-text-primary">{member.completedTasks}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Rating</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-current text-yellow-400" />
                    <span className="text-sm font-medium text-text-primary">{member.skillRating}</span>
                  </div>
                </div>
                
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center space-x-1 text-text-secondary text-sm">
                    <Mail className="w-3 h-3" />
                    <span>{member.email}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'vendors' && (
        <div className="space-y-4">
          {vendors.map((vendor) => (
            <div key={vendor.id} className="card p-6 hover:border-primary transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-text-primary text-lg">{vendor.name}</h3>
                      <p className="text-text-secondary">{vendor.serviceType}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      vendor.status === 'Active' ? 'bg-green-400/10 text-green-400' : 'bg-blue-400/10 text-blue-400'
                    }`}>
                      {vendor.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                    <div>
                      <div className="flex items-center space-x-1 mb-1">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span className="text-sm font-medium text-text-primary">{vendor.rating}</span>
                      </div>
                      <p className="text-xs text-text-secondary">Rating</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-text-primary">{vendor.projectsCompleted}</p>
                      <p className="text-xs text-text-secondary">Projects</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-text-primary">{vendor.avgResponseTime}</p>
                      <p className="text-xs text-text-secondary">Response Time</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-text-primary">{vendor.currentTasks}</p>
                      <p className="text-xs text-text-secondary">Active Tasks</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-4 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      <span>{vendor.contactEmail}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Phone className="w-4 h-4" />
                      <span>{vendor.contactPhone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-border rounded-lg transition-colors">
                    <Eye className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="p-2 hover:bg-border rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-text-secondary" />
                  </button>
                  <button className="btn-secondary text-sm">Contact</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SupplyChainManager