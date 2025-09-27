import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Video, 
  Calendar, 
  Users, 
  Clock,
  Play,
  Edit,
  Trash2,
  Copy
} from 'lucide-react'

const ProjectManager = ({ onNavigate, onSelectProject }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const projects = [
    {
      id: 1,
      name: "Brand Campaign Q4",
      description: "Marketing campaign for holiday season",
      status: "In Progress",
      progress: 75,
      type: "Marketing",
      created: "2024-01-15",
      lastModified: "2024-01-20",
      teamMembers: 4,
      videos: 3,
      thumbnail: "🎬"
    },
    {
      id: 2,
      name: "Product Demo Series",
      description: "Educational videos for new product features",
      status: "Ready",
      progress: 100,
      type: "Product",
      created: "2024-01-10",
      lastModified: "2024-01-18",
      teamMembers: 2,
      videos: 5,
      thumbnail: "📱"
    },
    {
      id: 3,
      name: "Social Media Content",
      description: "Daily social media video content",
      status: "Draft",
      progress: 25,
      type: "Social",
      created: "2024-01-20",
      lastModified: "2024-01-21",
      teamMembers: 3,
      videos: 8,
      thumbnail: "📱"
    },
    {
      id: 4,
      name: "Training Module",
      description: "Employee onboarding video series",
      status: "Rendering",
      progress: 90,
      type: "Education",
      created: "2024-01-12",
      lastModified: "2024-01-19",
      teamMembers: 5,
      videos: 2,
      thumbnail: "🎓"
    }
  ]

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || project.type.toLowerCase() === selectedFilter
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Ready': return 'text-green-400 bg-green-400/10'
      case 'In Progress': return 'text-blue-400 bg-blue-400/10'
      case 'Rendering': return 'text-orange-400 bg-orange-400/10'
      case 'Draft': return 'text-gray-400 bg-gray-400/10'
      default: return 'text-gray-400 bg-gray-400/10'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary">Manage your video projects and campaigns</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-2 bg-bg border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="all">All Types</option>
              <option value="marketing">Marketing</option>
              <option value="product">Product</option>
              <option value="social">Social</option>
              <option value="education">Education</option>
            </select>
            <button className="p-2 bg-bg border border-border rounded-lg hover:border-primary transition-colors">
              <Filter className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div key={project.id} className="card p-6 hover:border-primary transition-colors group cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="text-2xl">{project.thumbnail}</div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 hover:bg-border rounded">
                  <MoreVertical className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-text-primary mb-1">{project.name}</h3>
                <p className="text-sm text-text-secondary line-clamp-2">{project.description}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
                <span className="text-xs text-text-secondary">{project.type}</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Progress</span>
                  <span className="text-text-primary">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full">
                  <div 
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Video className="w-4 h-4" />
                  <span>{project.videos} videos</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{project.teamMembers} members</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>Created {project.created}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>Modified {project.lastModified}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
              <button 
                onClick={() => {
                  onSelectProject(project)
                  onNavigate('video-editor')
                }}
                className="flex-1 btn-primary text-sm py-2 flex items-center justify-center space-x-1"
              >
                <Play className="w-3 h-3" />
                <span>Open</span>
              </button>
              <button className="p-2 hover:bg-border rounded-lg transition-colors">
                <Edit className="w-4 h-4 text-text-secondary" />
              </button>
              <button className="p-2 hover:bg-border rounded-lg transition-colors">
                <Copy className="w-4 h-4 text-text-secondary" />
              </button>
              <button className="p-2 hover:bg-border rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <Video className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No projects found</h3>
          <p className="text-text-secondary mb-6">Create your first project to get started with VidFlow AI</p>
          <button className="btn-primary flex items-center space-x-2 mx-auto">
            <Plus className="w-4 h-4" />
            <span>Create Project</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default ProjectManager