import React, { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Heart, 
  Share2, 
  Play, 
  Download, 
  Calendar,
  Filter,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts'

const AnalyticsDashboard = ({ onNavigate }) => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('views')

  const performanceData = [
    { date: '2024-01-15', views: 4200, likes: 420, shares: 85, comments: 64 },
    { date: '2024-01-16', views: 3800, likes: 390, shares: 72, comments: 58 },
    { date: '2024-01-17', views: 5100, likes: 510, shares: 95, comments: 78 },
    { date: '2024-01-18', views: 4600, likes: 460, shares: 88, comments: 71 },
    { date: '2024-01-19', views: 6200, likes: 620, shares: 124, comments: 93 },
    { date: '2024-01-20', views: 5800, likes: 580, shares: 116, comments: 87 },
    { date: '2024-01-21', views: 7200, likes: 720, shares: 144, comments: 108 },
  ]

  const platformData = [
    { name: 'YouTube', views: 45230, percentage: 42, color: '#FF0000' },
    { name: 'Instagram', views: 32100, percentage: 30, color: '#E4405F' },
    { name: 'TikTok', views: 18540, percentage: 17, color: '#000000' },
    { name: 'Facebook', views: 11890, percentage: 11, color: '#1877F2' },
  ]

  const topVideos = [
    {
      id: 1,
      title: "Product Demo - Mobile App",
      thumbnail: "📱",
      views: 125430,
      likes: 8520,
      shares: 1240,
      duration: "2:15",
      published: "2024-01-18",
      performance: "+15%"
    },
    {
      id: 2,
      title: "Brand Story Campaign",
      thumbnail: "🎬",
      views: 98760,
      likes: 7210,
      shares: 980,
      duration: "1:45",
      published: "2024-01-15",
      performance: "+8%"
    },
    {
      id: 3,
      title: "Tutorial Series Ep. 1",
      thumbnail: "🎓",
      views: 76540,
      likes: 5430,
      shares: 760,
      duration: "3:30",
      published: "2024-01-12",
      performance: "+22%"
    },
    {
      id: 4,
      title: "Social Media Promo",
      thumbnail: "📢",
      views: 54320,
      likes: 4120,
      shares: 620,
      duration: "0:30",
      published: "2024-01-20",
      performance: "-3%"
    }
  ]

  const metrics = [
    {
      name: "Total Views",
      value: "2.4M",
      change: "+18.2%",
      changeType: "increase",
      icon: Eye,
      color: "text-blue-400"
    },
    {
      name: "Engagement Rate",
      value: "8.7%",
      change: "+2.1%",
      changeType: "increase",
      icon: Heart,
      color: "text-pink-400"
    },
    {
      name: "Share Rate",
      value: "4.2%",
      change: "+0.8%",
      changeType: "increase",
      icon: Share2,
      color: "text-green-400"
    },
    {
      name: "Avg. Watch Time",
      value: "1:42",
      change: "-0:08",
      changeType: "decrease",
      icon: Play,
      color: "text-purple-400"
    }
  ]

  const audienceData = [
    { age: '18-24', percentage: 28 },
    { age: '25-34', percentage: 35 },
    { age: '35-44', percentage: 22 },
    { age: '45-54', percentage: 12 },
    { age: '55+', percentage: 3 },
  ]

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics Dashboard</h1>
          <p className="text-text-secondary">Track your video performance and audience insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">{metric.name}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                <div className="flex items-center space-x-1 mt-1">
                  {metric.changeType === 'increase' ? (
                    <ArrowUpRight className="w-4 h-4 text-green-400" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-400" />
                  )}
                  <span className={`text-sm ${
                    metric.changeType === 'increase' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.change}
                  </span>
                  <span className="text-text-secondary text-sm">vs last period</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg bg-surface ${metric.color}`}>
                <metric.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-text-primary">Performance Trends</h3>
            <div className="flex space-x-2">
              {['views', 'likes', 'shares'].map((metric) => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    selectedMetric === metric
                      ? 'bg-primary text-white'
                      : 'bg-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {metric.charAt(0).toUpperCase() + metric.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#9CA3AF" tickFormatter={formatNumber} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                formatter={(value) => [formatNumber(value), selectedMetric]}
              />
              <Area 
                type="monotone" 
                dataKey={selectedMetric} 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.3} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Distribution */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Platform Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="percentage"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-3">
            {platformData.map((platform, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: platform.color }} />
                  <span className="text-sm text-text-primary font-medium">{platform.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{formatNumber(platform.views)}</p>
                  <p className="text-xs text-text-secondary">{platform.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Performing Videos */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-text-primary">Top Performing Videos</h3>
            <button 
              onClick={() => onNavigate('projects')}
              className="text-primary hover:text-accent transition-colors text-sm flex items-center space-x-1"
            >
              <span>View All</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-4">
            {topVideos.map((video) => (
              <div key={video.id} className="flex items-center space-x-4 p-4 bg-bg rounded-lg border border-border hover:border-primary transition-colors">
                <div className="w-16 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">{video.thumbnail}</span>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary mb-1">{video.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>{video.duration}</span>
                    <span>Published {video.published}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-4 mb-1">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-medium text-text-primary">{formatNumber(video.views)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm font-medium text-text-primary">{formatNumber(video.likes)}</span>
                    </div>
                  </div>
                  <div className={`text-sm font-medium flex items-center space-x-1 ${
                    video.performance.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {video.performance.startsWith('+') ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    <span>{video.performance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audience Demographics */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Audience Age Groups</h3>
          <div className="space-y-4">
            {audienceData.map((group, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-primary font-medium">{group.age}</span>
                  <span className="text-text-secondary">{group.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full">
                  <div 
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${group.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="font-medium text-text-primary mb-3">Quick Insights</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Best performing day</span>
                <span className="text-text-primary font-medium">Saturday</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Peak viewing time</span>
                <span className="text-text-primary font-medium">7-9 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Avg. engagement</span>
                <span className="text-text-primary font-medium">8.7%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard