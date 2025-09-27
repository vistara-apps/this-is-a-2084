import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Download, 
  Heart, 
  Play, 
  Image, 
  Music, 
  Video,
  Upload,
  Star,
  Clock,
  Eye
} from 'lucide-react'

const AssetBrowser = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', name: 'All Assets', icon: Grid3X3 },
    { id: 'videos', name: 'Videos', icon: Video },
    { id: 'images', name: 'Images', icon: Image },
    { id: 'audio', name: 'Audio', icon: Music },
  ]

  const assets = [
    {
      id: 1,
      name: "Modern City Skyline",
      type: "video",
      duration: "0:15",
      resolution: "4K",
      tags: ["city", "urban", "modern"],
      downloads: 1234,
      rating: 4.8,
      premium: false,
      thumbnail: "🏙️"
    },
    {
      id: 2,
      name: "Upbeat Corporate",
      type: "audio",
      duration: "2:30",
      format: "MP3",
      tags: ["corporate", "upbeat", "business"],
      downloads: 856,
      rating: 4.6,
      premium: true,
      thumbnail: "🎵"
    },
    {
      id: 3,
      name: "Tech Interface",
      type: "image",
      resolution: "2048x1536",
      format: "PNG",
      tags: ["tech", "ui", "interface"],
      downloads: 2341,
      rating: 4.9,
      premium: false,
      thumbnail: "📱"
    },
    {
      id: 4,
      name: "Nature Landscape",
      type: "video",
      duration: "0:30",
      resolution: "HD",
      tags: ["nature", "landscape", "outdoor"],
      downloads: 745,
      rating: 4.7,
      premium: false,
      thumbnail: "🌄"
    },
    {
      id: 5,
      name: "Minimal Piano",
      type: "audio",
      duration: "1:45",
      format: "WAV",
      tags: ["piano", "minimal", "calm"],
      downloads: 423,
      rating: 4.5,
      premium: true,
      thumbnail: "🎹"
    },
    {
      id: 6,
      name: "Team Meeting",
      type: "image",
      resolution: "1920x1080",
      format: "JPG",
      tags: ["business", "team", "meeting"],
      downloads: 1567,
      rating: 4.8,
      premium: false,
      thumbnail: "👥"
    }
  ]

  const filteredAssets = assets.filter(asset => {
    const matchesCategory = selectedCategory === 'all' || asset.type === selectedCategory.slice(0, -1)
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return Video
      case 'audio': return Music
      case 'image': return Image
      default: return Image
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Asset Library</h1>
          <p className="text-text-secondary">Royalty-free videos, images, and audio for your projects</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Asset</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Categories */}
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:text-text-primary hover:bg-border'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Search and View Controls */}
          <div className="flex flex-1 items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-bg border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
              />
            </div>
            
            <button className="p-2 bg-bg border border-border rounded-lg hover:border-primary transition-colors">
              <Filter className="w-4 h-4 text-text-secondary" />
            </button>
            
            <div className="flex border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-bg text-text-secondary hover:text-text-primary'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-bg text-text-secondary hover:text-text-primary'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Assets Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => {
            const TypeIcon = getTypeIcon(asset.type)
            return (
              <div key={asset.id} className="card p-4 group hover:border-primary transition-colors cursor-pointer">
                <div className="relative aspect-video bg-bg rounded-lg mb-3 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-4xl">{asset.thumbnail}</span>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full">
                      <Play className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full">
                      <Download className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full">
                      <Heart className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-2 left-2 flex items-center space-x-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                    <TypeIcon className="w-3 h-3 text-white" />
                    <span className="text-xs text-white capitalize">{asset.type}</span>
                  </div>
                  
                  {/* Premium Badge */}
                  {asset.premium && (
                    <div className="absolute top-2 right-2 bg-accent px-2 py-1 rounded-full">
                      <span className="text-xs font-medium text-white">PRO</span>
                    </div>
                  )}
                  
                  {/* Duration/Resolution */}
                  <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-xs text-white">
                      {asset.duration || asset.resolution}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium text-text-primary truncate">{asset.name}</h3>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <Star className="w-3 h-3 fill-current text-yellow-400" />
                      <span>{asset.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-text-secondary">
                      <Download className="w-3 h-3" />
                      <span>{asset.downloads}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {asset.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-border text-xs text-text-secondary rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left p-4 text-text-primary font-medium">Asset</th>
                  <th className="text-left p-4 text-text-primary font-medium">Type</th>
                  <th className="text-left p-4 text-text-primary font-medium">Duration/Size</th>
                  <th className="text-left p-4 text-text-primary font-medium">Rating</th>
                  <th className="text-left p-4 text-text-primary font-medium">Downloads</th>
                  <th className="text-left p-4 text-text-primary font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((asset) => {
                  const TypeIcon = getTypeIcon(asset.type)
                  return (
                    <tr key={asset.id} className="border-b border-border hover:bg-bg transition-colors">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                            <span className="text-lg">{asset.thumbnail}</span>
                          </div>
                          <div>
                            <p className="font-medium text-text-primary">{asset.name}</p>
                            <div className="flex space-x-1 mt-1">
                              {asset.tags.slice(0, 2).map((tag) => (
                                <span key={tag} className="px-1 py-0.5 bg-border text-xs text-text-secondary rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <TypeIcon className="w-4 h-4 text-text-secondary" />
                          <span className="text-text-primary capitalize">{asset.type}</span>
                          {asset.premium && (
                            <span className="px-2 py-0.5 bg-accent text-xs text-white rounded-full">PRO</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-text-primary">
                        {asset.duration || asset.resolution}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-current text-yellow-400" />
                          <span className="text-text-primary">{asset.rating}</span>
                        </div>
                      </td>
                      <td className="p-4 text-text-primary">{asset.downloads}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-border rounded transition-colors">
                            <Eye className="w-4 h-4 text-text-secondary" />
                          </button>
                          <button className="p-2 hover:bg-border rounded transition-colors">
                            <Download className="w-4 h-4 text-text-secondary" />
                          </button>
                          <button className="p-2 hover:bg-border rounded transition-colors">
                            <Heart className="w-4 h-4 text-text-secondary" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredAssets.length === 0 && (
        <div className="text-center py-12">
          <Image className="w-16 h-16 text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No assets found</h3>
          <p className="text-text-secondary">Try adjusting your search or browse different categories</p>
        </div>
      )}
    </div>
  )
}

export default AssetBrowser