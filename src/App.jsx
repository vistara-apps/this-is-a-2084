import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import VideoEditor from './components/VideoEditor'
import AssetBrowser from './components/AssetBrowser'
import SupplyChainManager from './components/SupplyChainManager'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import BillingManager from './components/BillingManager'
import ProjectManager from './components/ProjectManager'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveView} onSelectProject={setSelectedProject} />
      case 'projects':
        return <ProjectManager onNavigate={setActiveView} onSelectProject={setSelectedProject} />
      case 'video-editor':
        return <VideoEditor project={selectedProject} onNavigate={setActiveView} />
      case 'assets':
        return <AssetBrowser onNavigate={setActiveView} />
      case 'supply-chain':
        return <SupplyChainManager project={selectedProject} onNavigate={setActiveView} />
      case 'analytics':
        return <AnalyticsDashboard onNavigate={setActiveView} />
      case 'billing':
        return <BillingManager onNavigate={setActiveView} />
      default:
        return <Dashboard onNavigate={setActiveView} onSelectProject={setSelectedProject} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell 
        activeView={activeView} 
        onNavigate={setActiveView}
        selectedProject={selectedProject}
      >
        {renderContent()}
      </AppShell>
    </div>
  )
}

export default App