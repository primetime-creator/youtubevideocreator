import { useState } from 'react'
import { Youtube, CheckCircle2, AlertCircle, ExternalLink, Globe, Lock, Link2, Share2, Sparkles, UploadCloud } from 'lucide-react'

interface YouTubePublisherProps {
  isLinked: boolean
  channelName: string
  title: string
  description: string
  tags: string[]
  privacy: 'public' | 'unlisted' | 'private'
  onPublish: () => Promise<void>
  onConnectGoogle: () => void
  isPublishing: boolean
  publishedUrl?: string
  hasVideo: boolean
}

export function YouTubePublisher({
  isLinked,
  channelName,
  title,
  description,
  tags,
  privacy,
  onPublish,
  onConnectGoogle,
  isPublishing,
  publishedUrl,
  hasVideo
}: YouTubePublisherProps) {
  const [copied, setCopied] = useState(false)

  const copyUrl = () => {
    if (publishedUrl) {
      navigator.clipboard.writeText(publishedUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-red-600/10 text-red-400 border border-red-600/20">
            <Youtube className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              YouTube Automation Dispatch
            </h3>
            <p className="text-[11px] text-slate-400">Direct v3 API Video Upload Pipeline</p>
          </div>
        </div>

        {isLinked ? (
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Channel Linked: {channelName || 'Active'}
          </span>
        ) : (
          <button
            onClick={onConnectGoogle}
            className="text-xs bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg transition shadow-md shadow-red-600/20 flex items-center gap-1.5 cursor-pointer"
          >
            <Youtube className="w-3.5 h-3.5" />
            Connect YouTube
          </button>
        )}
      </div>

      {publishedUrl ? (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 space-y-3 animate-fade-in">
          <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Successfully Published to YouTube!</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={publishedUrl}
              className="flex-1 bg-slate-900 px-3 py-2 rounded-lg border border-emerald-800/80 font-mono text-xs text-emerald-300"
            />
            <button
              onClick={copyUrl}
              className="px-3 py-2 text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg transition"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <a
              href={publishedUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition"
              title="Open YouTube Video"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-slate-500 block font-semibold mb-0.5">Target Visibility</span>
              <span className="text-slate-200 capitalize font-medium flex items-center gap-1">
                {privacy === 'public' && <Globe className="w-3 h-3 text-emerald-400" />}
                {privacy === 'unlisted' && <Link2 className="w-3 h-3 text-amber-400" />}
                {privacy === 'private' && <Lock className="w-3 h-3 text-rose-400" />}
                {privacy} Mode
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-slate-500 block font-semibold mb-0.5">Automated Tags</span>
              <span className="text-slate-200 font-medium truncate block">
                {tags.length > 0 ? tags.slice(0, 3).join(', ') : 'Generated with metadata'}
              </span>
            </div>
          </div>

          <button
            onClick={onPublish}
            disabled={!hasVideo || isPublishing}
            className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg ${
              !hasVideo
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : isPublishing
                ? 'bg-red-700/60 text-red-200 cursor-wait border border-red-500/50'
                : isLinked
                ? 'bg-red-600 hover:bg-red-500 text-white cursor-pointer shadow-red-600/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-indigo-600/30'
            }`}
          >
            {isPublishing ? (
              <>
                <UploadCloud className="w-4 h-4 animate-bounce" />
                <span>Uploading & Publishing to YouTube...</span>
              </>
            ) : isLinked ? (
              <>
                <Youtube className="w-4 h-4 fill-current" />
                <span>Push Automatically to YouTube Channel</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Connect & Publish to YouTube</span>
              </>
            )}
          </button>

          {!isLinked && (
            <p className="text-[11px] text-center text-amber-400/90 font-medium">
              Connect your YouTube channel using Google OAuth to enable automated direct uploads.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
