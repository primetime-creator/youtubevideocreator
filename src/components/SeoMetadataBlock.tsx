import { useState } from 'react'
import { Copy, Check, Hash, Sparkles, FileText, Tag, BarChart3, Edit3 } from 'lucide-react'

interface SeoMetadataBlockProps {
  title: string
  description: string
  tags: string[]
  format: '16:9' | '9:16'
  onUpdateTitle: (title: string) => void
  onUpdateDesc: (desc: string) => void
}

export function SeoMetadataBlock({
  title,
  description,
  tags,
  format,
  onUpdateTitle,
  onUpdateDesc
}: SeoMetadataBlockProps) {
  const [copiedTitle, setCopiedTitle] = useState(false)
  const [copiedDesc, setCopiedDesc] = useState(false)
  const [copiedTags, setCopiedTags] = useState(false)

  const copyToClipboard = (text: string, setFn: (v: boolean) => void) => {
    navigator.clipboard.writeText(text)
    setFn(true)
    setTimeout(() => setFn(false), 2000)
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              YouTube Metadata Package
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                SEO Optimized
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">High-CTR Title, Description, and Algorithmic Tags</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Title */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              Generated YouTube Title
            </label>
            <button
              onClick={() => copyToClipboard(title, setCopiedTitle)}
              className="text-[11px] text-slate-400 hover:text-indigo-400 font-medium flex items-center gap-1 transition"
            >
              {copiedTitle ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedTitle ? 'Copied' : 'Copy'}
            </button>
          </div>
          <input
            type="text"
            id="out-title"
            value={title}
            onChange={(e) => onUpdateTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        {/* Description */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
              Video Description & Chapters
            </label>
            <button
              onClick={() => copyToClipboard(description, setCopiedDesc)}
              className="text-[11px] text-slate-400 hover:text-indigo-400 font-medium flex items-center gap-1 transition"
            >
              {copiedDesc ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedDesc ? 'Copied' : 'Copy'}
            </button>
          </div>
          <textarea
            id="out-desc"
            rows={4}
            value={description}
            onChange={(e) => onUpdateDesc(e.target.value)}
            className="w-full p-3.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 transition resize-none leading-relaxed"
          />
        </div>

        {/* Tags */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-indigo-400" />
              Viral Hashtags & Search Keywords
            </label>
            <button
              onClick={() => copyToClipboard(tags.map(t => `#${t}`).join(' '), setCopiedTags)}
              className="text-[11px] text-slate-400 hover:text-indigo-400 font-medium flex items-center gap-1 transition"
            >
              {copiedTags ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedTags ? 'Copied' : 'Copy Tags'}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 p-2 bg-slate-950/80 border border-slate-800 rounded-xl max-h-24 overflow-y-auto">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/60 flex items-center gap-1"
              >
                <Hash className="w-2.5 h-2.5 text-indigo-400" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
