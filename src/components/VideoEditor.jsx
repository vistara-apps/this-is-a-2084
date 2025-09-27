import React, { useState } from 'react'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize, 
  Download, 
  Share2,
  Layers,
  Type,
  Music,
  Image,
  Sparkles,
  Settings,
  Upload,
  Scissors,
  Palette
} from 'lucide-react'

const VideoEditor = ({ project, onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(120) // 2 minutes
  const [activePanel, setActivePanel] = useState('script')
  const [script, setScript] = useState('Create an engaging product demonstration video showcasing our new mobile app features...')

  const timelineItems = [
    { id: 1, type: 'video', name: 'Intro Scene', start: 0, duration: 15, color: 'bg-blue-400' },
    { id: 2, type: 'text', name: 'Title Card', start: 15, duration: 5, color: 'bg-purple-400' },
    { id: 3, type: 'video', name: 'Product Demo', start: 20, duration: 45, color: 'bg-blue-400' },
    { id: 4, type: 'audio', name: 'Background Music', start: 0, duration: 120, color: 'bg-green-400' },
    { id: 5, type: 'text', name: 'Call to Action', start: 100, duration: 20, color: 'bg-purple-400' },
  ]

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const panels = [
    { id: 'script', name: 'AI Script', icon: Type },
    { id: 'assets', name: 'Assets', icon: Image },
    { id: 'audio', name: 'Audio', icon: Music },
    { id: 'effects', name: 'Effects', icon: Sparkles },
    { id: 'settings', name: 'Settings', icon: Settings },
  ]

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-80 bg-surface border-r border-border flex flex-col">
          {/* Panel Tabs */}
          <div className="flex border-b border-border">
            {panels.map((panel) => (
              <button
                key={panel.id}
                onClick={() => setActivePanel(panel.id)}
                className={`flex-1 p-3 text-sm font-medium border-r border-border last:border-r-0 ${
                  activePanel === panel.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-border'
                }`}
              >
                <panel.icon className="w-4 h-4 mx-auto" />
              </button>
            ))}
          </div>

          {/* Panel Content */}
          <div className="flex-1 p-4 overflow-auto">
            {activePanel === 'script' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">AI Script Generator</h3>
                  <p className="text-sm text-text-secondary mb-4">
                    Describe your video concept and let AI generate a professional script.
                  </p>
                </div>
                <textarea
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  placeholder="Enter your video concept..."
                  className="w-full h-32 p-3 bg-bg border border-border rounded-lg text-text-primary placeholder-text-secondary resize-none focus:outline-none focus:border-primary"
                />
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Video</span>
                </button>
                
                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium text-text-primary mb-3">Templates</h4>
                  <div className="space-y-2">
                    {['Product Demo', 'Social Media', 'Tutorial', 'Marketing'].map((template) => (
                      <button
                        key={template}
                        className="w-full p-3 text-left bg-bg border border-border rounded-lg hover:border-primary transition-colors"
                      >
                        <span className="text-text-primary">{template}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activePanel === 'assets' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text-primary">Asset Library</h3>
                  <button onClick={() => onNavigate('assets')} className="text-primary text-sm hover:text-accent">
                    Browse All
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-video bg-bg border border-border rounded-lg p-2 cursor-pointer hover:border-primary transition-colors">
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded flex items-center justify-center">
                        <Image className="w-6 h-6 text-text-secondary" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full p-3 border-2 border-dashed border-border rounded-lg text-text-secondary hover:border-primary hover:text-primary transition-colors flex items-center justify-center space-x-2">
                  <Upload className="w-4 h-4" />
                  <span>Upload Asset</span>
                </button>
              </div>
            )}

            {activePanel === 'audio' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-text-primary">Audio Tracks</h3>
                
                <div className="space-y-3">
                  <div className="p-3 bg-bg border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-text-primary font-medium">AI Voiceover</span>
                      <button className="text-primary text-sm">Generate</button>
                    </div>
                    <p className="text-sm text-text-secondary">Professional narration from script</p>
                  </div>
                  
                  <div className="p-3 bg-bg border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-text-primary font-medium">Background Music</span>
                      <button className="text-primary text-sm">Browse</button>
                    </div>
                    <p className="text-sm text-text-secondary">Royalty-free music tracks</p>
                  </div>
                  
                  <div className="p-3 bg-bg border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-text-primary font-medium">Sound Effects</span>
                      <button className="text-primary text-sm">Add</button>
                    </div>
                    <p className="text-sm text-text-secondary">Enhance with sound effects</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center - Video Preview */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="flex-1 bg-black flex items-center justify-center relative">
            <div className="w-full max-w-4xl aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Play className="w-16 h-16 text-white/50 mx-auto mb-4" />
                <p className="text-white/70">Video Preview</p>
                <p className="text-white/50 text-sm">Generate your video to see preview</p>
              </div>
            </div>
            
            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
                </button>
                
                <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                  <SkipBack className="w-4 h-4 text-white" />
                </button>
                
                <div className="flex-1 flex items-center space-x-2">
                  <span className="text-white text-sm">{formatTime(currentTime)}</span>
                  <div className="flex-1 h-1 bg-white/20 rounded-full">
                    <div 
                      className="h-full bg-white rounded-full transition-all"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  <span className="text-white text-sm">{formatTime(duration)}</span>
                </div>
                
                <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                  <SkipForward className="w-4 h-4 text-white" />
                </button>
                
                <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                  <Volume2 className="w-4 h-4 text-white" />
                </button>
                
                <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                  <Maximize className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="h-40 bg-surface border-t border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-text-primary">Timeline</h3>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-border rounded transition-colors">
                  <Scissors className="w-4 h-4 text-text-secondary" />
                </button>
                <button className="p-2 hover:bg-border rounded transition-colors">
                  <Layers className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
            </div>
            
            <div className="relative h-20 bg-bg border border-border rounded-lg overflow-hidden">
              {timelineItems.map((item) => (
                <div
                  key={item.id}
                  className={`absolute h-6 ${item.color} rounded m-1 flex items-center px-2 cursor-pointer hover:opacity-80 transition-opacity`}
                  style={{
                    left: `${(item.start / duration) * 100}%`,
                    width: `${(item.duration / duration) * 100}%`,
                    top: item.type === 'video' ? '4px' : item.type === 'text' ? '28px' : '52px'
                  }}
                >
                  <span className="text-xs font-medium text-white truncate">{item.name}</span>
                </div>
              ))}
              
              {/* Playhead */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-white z-10"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Properties */}
        <div className="w-64 bg-surface border-l border-border p-4">
          <h3 className="font-semibold text-text-primary mb-4">Properties</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Resolution</label>
              <select className="w-full p-2 bg-bg border border-border rounded text-text-primary focus:outline-none focus:border-primary">
                <option>1920x1080 (HD)</option>
                <option>1280x720 (HD)</option>
                <option>3840x2160 (4K)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Frame Rate</label>
              <select className="w-full p-2 bg-bg border border-border rounded text-text-primary focus:outline-none focus:border-primary">
                <option>30 FPS</option>
                <option>24 FPS</option>
                <option>60 FPS</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Quality</label>
              <select className="w-full p-2 bg-bg border border-border rounded text-text-primary focus:outline-none focus:border-primary">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            
            <div className="pt-4 border-t border-border">
              <h4 className="font-medium text-text-primary mb-3">Export Options</h4>
              <div className="space-y-2">
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export Video</span>
                </button>
                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoEditor