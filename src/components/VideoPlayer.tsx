import { useState, useRef, useEffect } from 'react'
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Film, Sparkles, Layers, Download, Check, Youtube } from 'lucide-react'

interface VideoPlayerProps {
  videoUrl: string
  title: string
  format: '16:9' | '9:16'
  style: string
  isGenerating?: boolean
  progressStage?: string
}

export function VideoPlayer({ videoUrl, title, format, style, isGenerating, progressStage }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState('0:00')
  const [duration, setDuration] = useState('0:00')
  const [activeLayer, setActiveLayer] = useState<'composite' | 'render' | 'audio'>('composite')

  const isShorts = format === '9:16'

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100)
        setCurrentTime(formatSeconds(video.currentTime))
      }
    }

    const handleLoadedMetadata = () => {
      setDuration(formatSeconds(video.duration))
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setProgress(0)
    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('ended', handleEnded)
    }
  }, [videoUrl])

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60)
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return
    const pos = (parseFloat(e.target.value) / 100) * videoRef.current.duration
    videoRef.current.currentTime = pos
    setProgress(parseFloat(e.target.value))
  }

  const toggleFullscreen = () => {
    if (!videoRef.current) return
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
  }

  return (
    <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl flex flex-col group">
      {/* Aspect Ratio Container */}
      <div className={`relative flex items-center justify-center bg-black/90 overflow-hidden ${
        isShorts ? 'h-[440px] md:h-[500px]' : 'aspect-video min-h-[280px] max-h-[460px]'
      }`}>
        
        {/* Glow ambient background for aspect filling */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 via-black to-slate-950/40 pointer-events-none" />

        {/* Video Element */}
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            playsInline
            loop
            preload="metadata"
            className={`transition-all duration-300 object-contain max-h-full ${
              isShorts ? 'w-auto h-full max-w-[300px] rounded-xl shadow-2xl border border-slate-800/80 my-2' : 'w-full h-full'
            }`}
            onClick={togglePlay}
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-8 text-center text-slate-500">
            <Film className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
            <p className="text-sm font-semibold text-slate-400">No Video Rendered Yet</p>
            <p className="text-xs text-slate-600 max-w-xs mt-1">
              Configure prompts and click "Run AI Pipeline" to compile your first AI video asset.
            </p>
          </div>
        )}

        {/* Live Generation Overlay */}
        {isGenerating && (
          <div className="absolute inset-0 z-30 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <div className="relative mb-5">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 animate-spin">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-indigo-500/20 filter blur-lg animate-pulse" />
            </div>

            <h4 className="text-sm font-bold text-white tracking-wide uppercase">AI Video Pipeline Active</h4>
            <p className="text-xs text-indigo-300 font-mono mt-1 animate-pulse">
              {progressStage || 'Synthesizing motion frames...'}
            </p>

            <div className="w-56 h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full animate-[shimmer_2s_infinite] w-full" />
            </div>
          </div>
        )}

        {/* Watermark & Aspect Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            {format === '9:16' ? 'YouTube Shorts (9:16)' : 'YouTube Video (16:9)'}
          </span>
          <span className="text-[10px] font-semibold px-2 py-1 rounded-md bg-indigo-950/60 backdrop-blur-md text-indigo-300 border border-indigo-800/40 hidden sm:inline-block truncate max-w-[200px]">
            {style}
          </span>
        </div>

        {/* Center Play Button Overlay on Hover/Paused */}
        {videoUrl && !isPlaying && !isGenerating && (
          <button
            onClick={togglePlay}
            className="absolute z-20 w-14 h-14 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-xl shadow-indigo-600/30 transform transition active:scale-95 group-hover:scale-105"
          >
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </button>
        )}
      </div>

      {/* Control Bar */}
      {videoUrl && (
        <div className="bg-slate-900/95 border-t border-slate-800/80 px-4 py-3 flex flex-col gap-2">
          {/* Progress Timeline */}
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              onChange={handleSeek}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:h-2 transition-all"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>

              <button
                onClick={toggleMute}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <span className="text-[11px] font-mono text-slate-400 select-none">
                {currentTime} / {duration}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={videoUrl}
                download="ai-generated-video.mp4"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-semibold text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-800 transition flex items-center gap-1"
                title="Download MP4 Asset"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export MP4</span>
              </a>

              <button
                onClick={toggleFullscreen}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                title="Fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
