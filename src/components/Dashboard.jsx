import React from 'react'
import { 
  Play, 
  Users, 
  BarChart3, 
  Clock, 
  TrendingUp, 
  Video,
  FileText,
  Download,
  Eye,
  Heart,
  Share2
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const Dashboard = ({ onNavigate, onSelectProject }) => {
  const recentProjects = [
    { id: 1, name: "Brand Campaign Q4", status: "Rendering", progress: 85, type: "Marketing" },
    { id: 2, name: "Product Demo Video", status: "Ready", progress: 100, type: "Product" },
    { id: 3, name: "Social Media Series", status: "In Progress", progress: 45, type: "Social" },
    { id: 4, name: "Training Module", status: "Draft", progress: 20, type: "Education" }
  ]

  const analyticsData = [
    { name: 'Jan', views: 4000, engagement: 2400 },
    { name: 'Feb', views: 3000, engagement: 1398 },
    { name: 'Mar', views: 2000, engagement: 9800 },
    { name: 'Apr', views: 2780, engagement: 3908 },
    { name: 'May', views: 1890, engagement: 4800 },
    { name: 'Jun', views: 2390, engagement: 3800 },
  ]

  const distributionData = [
    { name: 'YouTube', value: 45, color: '#FF0000' },
    { name: 'Instagram', value: 30, color: '#E4405F' },
    { name: 'TikTok', value: 15, color: '#000000' },
    { name: 'Facebook', value: 10, color: '#1877F2' },
  ]

  const stats = [
    { label: "Videos Created", value: "1,234", change: "+12%", icon: Video, color: "text-blue-400" },
    { label: "Total Views", value: "2.4M", change: "+18%", icon: Eye, color: "text-green-400" },
    { label: "Active Projects", value: "23", change: "+5%", icon: FileText, color: "text-purple-400" },
    { label: "Team Members", value: "12", change: "+2%", icon: Users, color: "text-orange-400" },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="card p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Welcome back, John! 👋
            </h1>
            <p className="text-text-secondary">
              You have 3 videos rendering and 5 pending tasks.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('video-editor')}
            className="btn-primary flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>Create New Video</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-surface ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-text-primary">Recent Projects</h3>
            <button 
              onClick={() => onNavigate('projects')}
              className="text-primary hover:text-accent transition-colors text-sm"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div 
                key={project.id} 
                className="flex items-center justify-between p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors cursor-pointer"
                onClick={() => {
                  onSelectProject(project)
                  onNavigate('video-editor')
                }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <Video className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{project.name}</p>
                    <p className="text-sm text-text-secondary">{project.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${
                    project.status === 'Ready' ? 'text-green-400' : 
                    project.status === 'Rendering' ? 'text-blue-400' : 
                    'text-orange-400'
                  }`}>
                    {project.status}
                  </p>
                  <div className="w-20 h-2 bg-border rounded-full mt-1">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onNavigate('video-editor')}
              className="p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors text-left"
            >
              <Play className="w-6 h-6 text-primary mb-2" />
              <p className="font-medium text-text-primary">Generate Video</p>
              <p className="text-sm text-text-secondary">AI-powered creation</p>
            </button>
            <button 
              onClick={() => onNavigate('assets')}
              className="p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors text-left"
            >
              <Download className="w-6 h-6 text-green-400 mb-2" />
              <p className="font-medium text-text-primary">Browse Assets</p>
              <p className="text-sm text-text-secondary">Royalty-free media</p>
            </button>
            <button 
              onClick={() => onNavigate('supply-chain')}
              className="p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors text-left"
            >
              <Users className="w-6 h-6 text-purple-400 mb-2" />
              <p className="font-medium text-text-primary">Manage Team</p>
              <p className="text-sm text-text-secondary">Tasks & vendors</p>
            </button>
            <button 
              onClick={() => onNavigate('analytics')}
              className="p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors text-left"
            >
              <BarChart3 className="w-6 h-6 text-orange-400 mb-2" />
              <p className="font-medium text-text-primary">View Analytics</p>
              <p className="text-sm text-text-secondary">Performance insights</p>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-text-primary">Performance Overview</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-primary text-white text-sm rounded-md">7d</button>
              <button className="px-3 py-1 bg-border text-text-secondary text-sm rounded-md">30d</button>
              <button className="px-3 py-1 bg-border text-text-secondary text-sm rounded-md">90d</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Area type="monotone" dataKey="views" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              <Area type="monotone" dataKey="engagement" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Chart */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Distribution Channels</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {distributionData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-text-secondary">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-text-primary">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard