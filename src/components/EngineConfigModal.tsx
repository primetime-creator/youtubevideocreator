import { useState, useEffect } from 'react'
import { StudioConfig } from '@/types'
import { Key, Sparkles, Shield, RefreshCw, CheckCircle2, Eye, EyeOff, Youtube, Sliders, Music, Zap, ExternalLink } from 'lucide-react'

interface EngineConfigModalProps {
  isOpen: boolean
  onClose: () => void
  config: StudioConfig
  onSave: (newConfig: StudioConfig) => void
  onTestConnection: () => void
}

export function EngineConfigModal({ isOpen, onClose, config, onSave, onTestConnection }: EngineConfigModalProps) {
  const [formData, setFormData] = useState<StudioConfig>(config)
  const [showOpenAI, setShowOpenAI] = useState(false)
  const [showReplicate, setShowReplicate] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<'api' | 'youtube' | 'rendering'>('api')

  useEffect(() => {
    setFormData(config)
  }, [config])

  if (!isOpen) return null

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
    setSavedSuccess(true)
    setTimeout(() => {
      setSavedSuccess(false)
      onClose()
    }, 900)
  }

  const fillDemoKeys = () => {
    setFormData(prev => ({
      ...prev,
      openaiKey: 'sk-proj-demo-live-video-gen-key-89192471',
      replicateKey: 'r8_demo_neural_render_engine_v3_99182',
      googleClientId: '892182736192-mockyoutubeclientid.apps.googleusercontent.com',
      youtubeChannelName: 'NextGen AI Creative Studio'
    }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                Engine Configuration
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Settings & Auth
                </span>
              </h2>
              <p className="text-xs text-slate-400">Manage LLM, neural video diffusion, and YouTube OAuth credentials</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('api')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'api' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            AI Pipeline APIs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('youtube')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'youtube' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Youtube className="w-3.5 h-3.5" />
            YouTube Integration
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rendering')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'rendering' 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Render & Audio Defaults
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="overflow-y-auto flex-1 p-6 space-y-5">
          {activeTab === 'api' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-xs text-indigo-300 flex items-start gap-3">
                <Sparkles className="w-4 h-4 shrink-0 text-indigo-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-indigo-200">Local Sandbox Key Storage</p>
                  <p className="text-slate-300 mt-0.5">
                    Keys are safely retained in browser storage for rapid prototyping. If left blank or in test mode, the studio uses built-in smart synthesis fallbacks.
                  </p>
                </div>
              </div>

              {/* OpenAI Key */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <span>OpenAI API Key</span>
                    <span className="text-[10px] text-slate-500 font-mono">(GPT-4o Script & Metadata Engine)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowOpenAI(!showOpenAI)}
                    className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1"
                  >
                    {showOpenAI ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    {showOpenAI ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showOpenAI ? 'text' : 'password'}
                    id="openai-key"
                    value={formData.openaiKey}
                    onChange={e => setFormData({ ...formData, openaiKey: e.target.value })}
                    placeholder="sk-proj-..."
                    className="w-full px-3.5 py-2.5 bg-slate-800/90 rounded-xl border border-slate-700 text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  />
                </div>
              </div>

              {/* Replicate Key */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <span>Replicate API Token</span>
                    <span className="text-[10px] text-slate-500 font-mono">(Sora / Wan2.1 / Stable Video Diffusion)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowReplicate(!showReplicate)}
                    className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1"
                  >
                    {showReplicate ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    {showReplicate ? 'Hide' : 'Show'}
                  </button>
                </div>
                <input
                  type={showReplicate ? 'text' : 'password'}
                  id="replicate-key"
                  value={formData.replicateKey}
                  onChange={e => setFormData({ ...formData, replicateKey: e.target.value })}
                  placeholder="r8_..."
                  className="w-full px-3.5 py-2.5 bg-slate-800/90 rounded-xl border border-slate-700 text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={fillDemoKeys}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline underline-offset-4 flex items-center gap-1"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Fill with Demo / Testing Credentials
                </button>
              </div>
            </div>
          )}

          {activeTab === 'youtube' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Google OAuth Client ID
                </label>
                <input
                  type="text"
                  id="google-client-id"
                  value={formData.googleClientId}
                  onChange={e => setFormData({ ...formData, googleClientId: e.target.value })}
                  placeholder="xxxx.apps.googleusercontent.com"
                  className="w-full px-3.5 py-2.5 bg-slate-800/90 rounded-xl border border-slate-700 text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
                <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-400 shrink-0" />
                  Used with YouTube Data API v3 scope (<code>https://www.googleapis.com/auth/youtube.upload</code>)
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Default Target Channel Name
                </label>
                <input
                  type="text"
                  value={formData.youtubeChannelName}
                  onChange={e => setFormData({ ...formData, youtubeChannelName: e.target.value })}
                  placeholder="e.g. AI Cinema & Shorts Lab"
                  className="w-full px-3.5 py-2.5 bg-slate-800/90 rounded-xl border border-slate-700 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Default Upload Visibility
                </label>
                <select
                  value={formData.privacyStatus}
                  onChange={e => setFormData({ ...formData, privacyStatus: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 bg-slate-800 rounded-xl border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition"
                >
                  <option value="public">Public (Immediate worldwide distribution)</option>
                  <option value="unlisted">Unlisted (Accessible via direct link only)</option>
                  <option value="private">Private (Owner only inspection)</option>
                </select>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60">
                <input
                  type="checkbox"
                  id="autoPublish"
                  checked={formData.autoPublish}
                  onChange={e => setFormData({ ...formData, autoPublish: e.target.checked })}
                  className="w-4 h-4 rounded text-indigo-600 bg-slate-700 border-slate-600 focus:ring-indigo-500"
                />
                <label htmlFor="autoPublish" className="text-xs text-slate-300 cursor-pointer select-none">
                  <span className="font-semibold block text-slate-200">Auto-Push on Render Completion</span>
                  Automatically queue video straight to YouTube as soon as AI pipeline finishing steps succeed.
                </label>
              </div>
            </div>
          )}

          {activeTab === 'rendering' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Target Resolution
                  </label>
                  <select
                    value={formData.resolution}
                    onChange={e => setFormData({ ...formData, resolution: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-slate-800 rounded-xl border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition"
                  >
                    <option value="1080p">1080p Full HD (Balanced speed)</option>
                    <option value="4k">4K Ultra HD (High visual fidelity)</option>
                    <option value="720p">720p Fast Draft (Fast iteration)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Frame Rate (FPS)
                  </label>
                  <select
                    value={formData.fps}
                    onChange={e => setFormData({ ...formData, fps: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-slate-800 rounded-xl border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition"
                  >
                    <option value="30">30 FPS (Standard YouTube)</option>
                    <option value="60">60 FPS (Ultra Smooth Motion)</option>
                    <option value="24">24 FPS (Cinematic Film Look)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5 text-indigo-400" />
                  Background Soundtrack Synthesis
                </label>
                <select
                  value={formData.soundtrackStyle}
                  onChange={e => setFormData({ ...formData, soundtrackStyle: e.target.value as any })}
                  className="w-full px-3.5 py-2 bg-slate-800 rounded-xl border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition"
                >
                  <option value="electronic">Cyber & Synthwave Beats (Energetic)</option>
                  <option value="cinematic">Cinematic Orchestral & Bass (Dramatic)</option>
                  <option value="upbeat">Upbeat & Whimsical (Children / Toddler / Casual)</option>
                  <option value="ambient">Deep Ambient Atmospheric Drone (Documentary)</option>
                  <option value="none">No Background Music (Voiceover Only)</option>
                </select>
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {savedSuccess && (
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 animate-pulse">
                  <CheckCircle2 className="w-4 h-4" />
                  Settings applied!
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-xl transition shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Engine Configuration
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
