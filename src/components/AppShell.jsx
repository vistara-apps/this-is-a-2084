import React, { useState } from 'react'
import { 
  LayoutDashboard, 
  Video, 
  FolderOpen, 
  Settings, 
  BarChart3, 
  CreditCard,
  Users,
  ImageIcon,
  Menu,
  X,
  Play,
  Sparkles
} from 'lucide-react'

const AppShell = ({ children, activeView, onNavigate, selectedProject }) => {
  const [sidebarExpanded, setSidebarExpanded] = useState(true)

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'video-editor', label: 'Video Editor', icon: Video },
    { id: 'assets', label: 'Asset Library', icon: ImageIcon },
    { id: 'supply-chain', label: 'Supply Chain', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className={`${sidebarExpanded ? 'w-64' : 'w-16'} transition-all duration-250 bg-surface border-r border-border flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {sidebarExpanded && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-text-primary">VidFlow AI</h1>
                <p className="text-xs text-text-secondary">Professional Videos</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="p-2 hover:bg-border rounded-lg transition-colors"
          >
            {sidebarExpanded ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-left ${
                activeView === item.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-border'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarExpanded && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        {sidebarExpanded && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">JD</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">John Doe</p>
                <p className="text-xs text-text-secondary">Pro Plan</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-surface border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-text-primary capitalize">
                {activeView.replace('-', ' ')}
              </h2>
              {selectedProject && (
                <div className="flex items-center space-x-2 text-text-secondary">
                  <span>/</span>
                  <span className="text-accent">{selectedProject.name}</span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-primary flex items-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Generate Video</span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto bg-bg">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell