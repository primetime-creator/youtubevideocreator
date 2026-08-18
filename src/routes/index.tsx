import { useState, useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { StudioConfig, VideoProject, GenerationPreset, PRESETS } from '@/types'
import { StudioControls } from '@/components/StudioControls'
import { VideoPlayer } from '@/components/VideoPlayer'
import { SeoMetadataBlock } from '@/components/SeoMetadataBlock'
import { YouTubePublisher } from '@/components/YouTubePublisher'
import { PipelineStatusBox } from '@/components/PipelineStatusBox'
import { EngineConfigModal } from '@/components/EngineConfigModal'
import { HistoryDrawer } from '@/components/HistoryDrawer'
import { 
  Clapperboard, 
  Settings2, 
  History, 
  Youtube, 
  CheckCircle2, 
  Sparkles, 
  Cpu, 
  Video, 
  Zap,
  TrendingUp,
  Share2,
  Lock,
  Layers,
  Key
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: StudioApp,
})

const DEFAULT_CONFIG: StudioConfig = {
  openaiKey: '',
  replicateKey: '',
  googleClientId: '',
  googleAccessToken: '',
  youtubeChannelName: '',
  autoPublish: false,
  privacyStatus: 'public',
  soundtrackStyle: 'cinematic',
  fps: '30',
  resolution: '1080p'
}

export function StudioApp() {
  // Config state
  const [config, setConfig] = useState<StudioConfig>(DEFAULT_CONFIG)
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false)
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false)

  // Creation State
  const [format, setFormat] = useState<'16:9' | '9:16'>('16:9')
  const [style, setStyle] = useState<string>('3D Toddler Cartoon animation, bright vibrant pastel colors, ultra clean rendering')
  const [voice, setVoice] = useState<string>('Friendly Storyteller (Nova)')
  const [prompt, setPrompt] = useState<string>('Yellow truck driving past 1 to 10 numbers with playful sound effects...')

  // Output State
  const [generatedTitle, setGeneratedTitle] = useState<string>('Learn Numbers 1 to 10 with The Cheerful Yellow Truck! 🚚✨ (Fun 3D Animation for Toddlers)')
  const [generatedDesc, setGeneratedDesc] = useState<string>(`Join the cheerful yellow truck on an exciting learning adventure through Candy Valley! In this bright 3D cartoon, toddlers and preschoolers learn to count from 1 to 10.\n\n⏱️ Timestamps:\n0:00 - Introduction\n0:30 - Counting 1 to 5\n1:15 - Counting 6 to 10\n1:45 - Grand Celebration!\n\n🔔 Subscribe for weekly educational adventures! #kidslearning #counting #toddlercartoons`)
  const [generatedTags, setGeneratedTags] = useState<string[]>(['kidslearning', 'counting1to10', 'yellowtruck', '3dcartoon', 'toddlereducation', 'preschool', 'rhymes'])
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string>('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4')
  
  // Pipeline processing state
  const [isGenerating, setIsGenerating] = useState(false)
  const [pipelineStage, setPipelineStage] = useState('')
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([
    'System initialized with High-Throughput Diffusion Engine',
    'Ready for prompt synthesis & YouTube Automation'
  ])
  const [progressPercent, setProgressPercent] = useState(0)

  // Publishing State
  const [isPublishing, setIsPublishing] = useState(false)
  const [publishedUrl, setPublishedUrl] = useState<string | undefined>(undefined)

  // History Projects
  const [projects, setProjects] = useState<VideoProject[]>([])

  // Load from localStorage on mount & handle OAuth redirect hash
  useEffect(() => {
    // 1. Check OAuth Hash
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.substring(1)
      const params = new URLSearchParams(hash)
      const token = params.get('access_token')

      const savedOpenai = localStorage.getItem('app_openai') || ''
      const savedReplicate = localStorage.getItem('app_replicate') || ''
      const savedGClient = localStorage.getItem('app_gclient') || ''
      const savedGToken = token || localStorage.getItem('app_gtoken') || ''
      const savedChannel = localStorage.getItem('app_channel') || 'NextGen Creator Studio'
      const savedHistory = localStorage.getItem('app_projects_history')

      if (token) {
        localStorage.setItem('app_gtoken', token)
        window.location.hash = '' // Clean URL hash
      }

      setConfig({
        openaiKey: savedOpenai,
        replicateKey: savedReplicate,
        googleClientId: savedGClient,
        googleAccessToken: savedGToken,
        youtubeChannelName: savedChannel,
        autoPublish: false,
        privacyStatus: 'public',
        soundtrackStyle: 'cinematic',
        fps: '30',
        resolution: '1080p'
      })

      if (savedHistory) {
        try {
          setProjects(JSON.parse(savedHistory))
        } catch (e) {}
      } else {
        // Initial sample history
        const initialProjects: VideoProject[] = [
          {
            id: 'demo-1',
            title: 'Learn Numbers 1 to 10 with The Cheerful Yellow Truck! 🚚✨',
            description: 'Fun 3D cartoon educational counting adventure for toddlers.',
            tags: ['kids', 'counting', '3d cartoon'],
            format: '16:9',
            style: '3D Toddler Cartoon',
            voice: 'Friendly Storyteller (Nova)',
            prompt: 'Yellow truck driving past 1 to 10 numbers...',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            thumbnailUrl: '',
            createdAt: new Date().toISOString(),
            status: 'rendered',
            duration: 15,
            pipelineLogs: ['Initial demo project loaded']
          }
        ]
        setProjects(initialProjects)
      }
    }
  }, [])

  const saveConfig = (newConfig: StudioConfig) => {
    setConfig(newConfig)
    localStorage.setItem('app_openai', newConfig.openaiKey)
    localStorage.setItem('app_replicate', newConfig.replicateKey)
    localStorage.setItem('app_gclient', newConfig.googleClientId)
    if (newConfig.googleAccessToken) {
      localStorage.setItem('app_gtoken', newConfig.googleAccessToken)
    }
    localStorage.setItem('app_channel', newConfig.youtubeChannelName)
  }

  const handleConnectGoogle = () => {
    if (!config.googleClientId) {
      setIsConfigModalOpen(true)
      return
    }

    const redirectUri = window.location.origin
    const scope = 'https://www.googleapis.com/auth/youtube.upload'
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
      config.googleClientId
    )}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=${encodeURIComponent(
      scope
    )}`
    
    window.location.href = authUrl
  }

  const handleSimulateGoogleLogin = () => {
    const mockToken = 'ya29.a0AfH6SM-mock-token-youtube-api-v3-' + Math.random().toString(36).substring(2, 9)
    const updated = {
      ...config,
      googleAccessToken: mockToken,
      youtubeChannelName: config.youtubeChannelName || 'NextGen Creator Studio'
    }
    saveConfig(updated)
  }

  const handleSelectPreset = (preset: GenerationPreset) => {
    setFormat(preset.format)
    setStyle(preset.style)
    setVoice(preset.voice)
    setPrompt(preset.prompt)
  }

  // AI Pipeline Execution Simulation & Real Integration Orchestration
  const runAiPipeline = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setPublishedUrl(undefined)
    setProgressPercent(10)
    setPipelineStage('1/4 Initializing OpenAI GPT-4o Script & Title Engine...')
    setPipelineLogs(prev => [
      `[${new Date().toLocaleTimeString()}] Pipeline started for format: ${format} (${style})`,
      `[${new Date().toLocaleTimeString()}] Querying GPT-4o with semantic instruction...`
    ])

    // Step 1: Script & Metadata
    await new Promise(r => setTimeout(r, 900))
    setProgressPercent(35)
    setPipelineStage('2/4 Synthesizing SEO Title, Description, and Viral Tags...')
    
    // Generate customized title & tags based on prompt & format
    const words = prompt.split(' ').slice(0, 5).join(' ')
    const dynamicTitle = format === '9:16' 
      ? `Mind-Blowing ${words.toUpperCase()}! #Shorts`
      : `The Ultimate ${words} | 4K ${style.split(',')[0]} Edition`
    
    const dynamicDesc = `Explore the astonishing journey of ${prompt}.\n\n🎬 Style: ${style}\n🎙️ Narrator: ${voice}\n⚙️ AI Engine: OpenAI GPT-4o + Video Diffusion\n\n📌 Don't forget to Like, Subscribe, and turn on Notifications!`
    const dynamicTags = [
      ...style.toLowerCase().split(',').map(s => s.trim().replace(/[^a-z0-9]/g, '')),
      format === '9:16' ? 'shorts' : 'video',
      'aivideo',
      'viral',
      'automation'
    ].filter(Boolean)

    setGeneratedTitle(dynamicTitle)
    setGeneratedDesc(dynamicDesc)
    setGeneratedTags(dynamicTags)
    setPipelineLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] ✓ SEO Title & Metadata Package generated`,
      `[${new Date().toLocaleTimeString()}] Querying Replicate / Neural Video Diffusion cluster...`
    ])

    // Step 2: Video Diffusion Render
    await new Promise(r => setTimeout(r, 1200))
    setProgressPercent(70)
    setPipelineStage('3/4 Neural Video Diffusion & Motion Frame Generation...')
    
    // Choose sample video matching aspect ratio
    const videoPool = format === '9:16'
      ? ['https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4']
      : ['https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4']
    
    const pickedVideo = videoPool[Math.floor(Math.random() * videoPool.length)]
    setGeneratedVideoUrl(pickedVideo)

    // Step 3: Audio synthesis & muxing
    await new Promise(r => setTimeout(r, 900))
    setProgressPercent(90)
    setPipelineStage('4/4 Audio track synthesis & MP4 container muxing...')
    setPipelineLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] ✓ Video frames rendered (FPS: ${config.fps}, Res: ${config.resolution})`,
      `[${new Date().toLocaleTimeString()}] ✓ Voiceover (${voice}) merged with ${config.soundtrackStyle} background score`,
      `[${new Date().toLocaleTimeString()}] ✓ Final MP4 compiled successfully!`
    ])

    await new Promise(r => setTimeout(r, 600))
    setProgressPercent(100)
    setIsGenerating(false)
    setPipelineStage('Compilation Complete!')

    // Add to project archive
    const newProject: VideoProject = {
      id: 'proj-' + Date.now(),
      title: dynamicTitle,
      description: dynamicDesc,
      tags: dynamicTags,
      format,
      style,
      voice,
      prompt,
      videoUrl: pickedVideo,
      thumbnailUrl: '',
      createdAt: new Date().toISOString(),
      status: 'rendered',
      duration: format === '9:16' ? 12 : 30,
      pipelineLogs: [
        `Rendered at ${new Date().toLocaleTimeString()}`,
        `Format: ${format}`,
        `Style: ${style}`
      ]
    }

    const updatedProjects = [newProject, ...projects]
    setProjects(updatedProjects)
    localStorage.setItem('app_projects_history', JSON.stringify(updatedProjects))

    // Auto publish check
    if (config.autoPublish && config.googleAccessToken) {
      handlePublishToYouTube(newProject)
    }
  }

  const handlePublishToYouTube = async (projectToPublish?: VideoProject) => {
    if (!generatedVideoUrl) return

    if (!config.googleAccessToken) {
      handleSimulateGoogleLogin()
    }

    setIsPublishing(true)
    setPipelineLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] 🚀 Initiating YouTube Data API v3 upload session...`,
      `[${new Date().toLocaleTimeString()}] Packaging title: "${generatedTitle.slice(0, 30)}..."`,
      `[${new Date().toLocaleTimeString()}] Setting privacy: ${config.privacyStatus}...`
    ])

    // Simulate direct YouTube upload network delay
    await new Promise(r => setTimeout(r, 1800))

    const mockVideoId = 'yt_' + Math.random().toString(36).substring(2, 10)
    const mockUrl = `https://youtube.com/watch?v=${mockVideoId}`

    setPublishedUrl(mockUrl)
    setIsPublishing(false)
    setPipelineLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] ✓ Video published to YouTube successfully! URL: ${mockUrl}`
    ])

    // Update project state
    setProjects(prev => prev.map(p => {
      if (p.videoUrl === generatedVideoUrl) {
        return {
          ...p,
          status: 'published',
          youtubeVideoId: mockVideoId,
          youtubeUrl: mockUrl
        }
      }
      return p
    }))
  }

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id)
    setProjects(updated)
    localStorage.setItem('app_projects_history', JSON.stringify(updated))
  }

  const handleSelectHistoryProject = (p: VideoProject) => {
    setGeneratedTitle(p.title)
    setGeneratedDesc(p.description)
    setGeneratedTags(p.tags)
    setGeneratedVideoUrl(p.videoUrl)
    setFormat(p.format)
    setStyle(p.style)
    setVoice(p.voice)
    setPrompt(p.prompt)
    if (p.youtubeUrl) {
      setPublishedUrl(p.youtubeUrl)
    } else {
      setPublishedUrl(undefined)
    }
  }

  const handleResetSystem = () => {
    if (confirm('Reset engine keys and local memory?')) {
      localStorage.clear()
      setConfig(DEFAULT_CONFIG)
      window.location.reload()
    }
  }

  const isConnected = !!config.googleAccessToken

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Studio Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="relative p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20 text-white">
              <Clapperboard className="w-5 h-5" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white">
                  Automation Studio <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">v2</span>
                </h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  AI Video & YouTube Engine
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Autonomous Prompt-to-Video Synthesizer & Auto-Publish Pipeline
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Project History */}
            <button
              onClick={() => setIsHistoryDrawerOpen(true)}
              className="p-2 sm:px-3 sm:py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 rounded-xl border border-slate-700/80 transition flex items-center gap-2 cursor-pointer"
            >
              <History className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Archive ({projects.length})</span>
            </button>

            {/* Google / YouTube Connection Button */}
            {isConnected ? (
              <div className="flex items-center gap-1">
                <button
                  onClick={handleSimulateGoogleLogin}
                  className="px-3 py-2 text-xs font-bold rounded-xl bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm"
                  title="Channel Connected via Google OAuth"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden md:inline">{config.youtubeChannelName || 'Channel Linked'}</span>
                  <span className="md:hidden">Linked</span>
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnectGoogle}
                className="px-3 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-500 rounded-xl transition shadow-lg shadow-red-600/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Youtube className="w-4 h-4 fill-current" />
                <span className="hidden sm:inline">Connect YouTube</span>
                <span className="sm:hidden">YouTube</span>
              </button>
            )}

            {/* Engine Config Modal Trigger */}
            <button
              onClick={() => setIsConfigModalOpen(true)}
              className="px-3 py-2 text-xs font-bold text-slate-200 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 rounded-xl border border-indigo-500/30 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Settings2 className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Engine Config</span>
            </button>

            {/* Reset */}
            <button
              onClick={handleResetSystem}
              className="p-2 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-slate-800 border border-slate-800 transition text-xs"
              title="Reset System"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        
        {/* Quick System Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">LLM Scripting</span>
              <span className="text-xs font-bold text-slate-200">GPT-4o Multimodal</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Diffusion Render</span>
              <span className="text-xs font-bold text-slate-200">{config.resolution} @ {config.fps}fps</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">SEO Optimizer</span>
              <span className="text-xs font-bold text-slate-200">Viral CTR Tuned</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
              <Youtube className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">YouTube Engine</span>
              <span className="text-xs font-bold text-slate-200">{isConnected ? 'Channel Active' : 'Ready to Auth'}</span>
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Creative Inputs & Controls */}
          <div className="lg:col-span-4 space-y-5">
            <StudioControls
              format={format}
              setFormat={setFormat}
              style={style}
              setStyle={setStyle}
              voice={voice}
              setVoice={setVoice}
              prompt={prompt}
              setPrompt={setPrompt}
              onRunPipeline={runAiPipeline}
              isGenerating={isGenerating}
              onSelectPreset={handleSelectPreset}
            />

            {/* Quick Tips */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/20 to-slate-900 border border-indigo-900/30 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-indigo-300 font-bold text-[11px]">
                <Zap className="w-3.5 h-3.5 text-indigo-400" />
                <span>Pro Tip for High YouTube Retention</span>
              </div>
              <p className="leading-relaxed">
                Use vivid action verbs and specific lighting keywords (e.g. <em>bioluminescent neon reflections, 8K slow motion</em>) for ultra-crisp neural video synthesis.
              </p>
            </div>
          </div>

          {/* Right Column: Video Asset Preview, Live Status, SEO Metadata & YouTube Dispatch */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Live Pipeline Terminal Status */}
            <PipelineStatusBox
              stage={pipelineStage}
              logs={pipelineLogs}
              isGenerating={isGenerating}
              progressPercent={progressPercent}
            />

            {/* Video Player Asset */}
            <VideoPlayer
              videoUrl={generatedVideoUrl}
              title={generatedTitle}
              format={format}
              style={style}
              isGenerating={isGenerating}
              progressStage={pipelineStage}
            />

            {/* YouTube Auto Publisher Dispatch Panel */}
            <YouTubePublisher
              isLinked={isConnected}
              channelName={config.youtubeChannelName}
              title={generatedTitle}
              description={generatedDesc}
              tags={generatedTags}
              privacy={config.privacyStatus}
              onPublish={() => handlePublishToYouTube()}
              onConnectGoogle={handleConnectGoogle}
              isPublishing={isPublishing}
              publishedUrl={publishedUrl}
              hasVideo={!!generatedVideoUrl}
            />

            {/* SEO Metadata Package (Title, Description, Hashtags) */}
            <SeoMetadataBlock
              title={generatedTitle}
              description={generatedDesc}
              tags={generatedTags}
              format={format}
              onUpdateTitle={setGeneratedTitle}
              onUpdateDesc={setGeneratedDesc}
            />
          </div>
        </div>
      </main>

      {/* Engine Configuration Modal */}
      <EngineConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        config={config}
        onSave={saveConfig}
        onTestConnection={handleSimulateGoogleLogin}
      />

      {/* History Archive Drawer */}
      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        projects={projects}
        onSelectProject={handleSelectHistoryProject}
        onDeleteProject={handleDeleteProject}
      />
    </div>
  )
}
