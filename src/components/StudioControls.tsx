import { useState } from 'react'
import { PRESETS, GenerationPreset } from '@/types'
import { Sparkles, SlidersHorizontal, Wand2, Music, Mic, Layers, Film, ArrowRight, Play } from 'lucide-react'

interface StudioControlsProps {
  format: '16:9' | '9:16'
  setFormat: (fmt: '16:9' | '9:16') => void
  style: string
  setStyle: (st: string) => void
  voice: string
  setVoice: (vc: string) => void
  prompt: string
  setPrompt: (p: string) => void
  onRunPipeline: () => void
  isGenerating: boolean
  onSelectPreset: (preset: GenerationPreset) => void
}

const STYLES = [
  { label: '3D Toddler / Kids Cartoon', value: '3D Toddler Cartoon animation, bright vibrant pastel colors, ultra clean rendering' },
  { label: 'Anime & Cyber Manga', value: 'Vibrant Anime Illustration, cinematic rain reflections, smooth motion' },
  { label: 'Hyper-Realistic 4K Documentary', value: 'Hyper-realistic 4K Ocean Documentary, bioluminescent dark underwater' },
  { label: 'Cinematic IMAX Sci-Fi', value: 'Cinematic Photorealistic Sci-Fi, IMAX space render, raytraced cosmic dust' },
  { label: 'Dark Cinematic Moody & Slow-mo', value: 'Dark Cinematic Moody, high contrast gold rim light, 8k slow motion' },
  { label: 'Vintage 90s VHS Camcorder', value: 'Authentic 90s VHS analog tape grain, warm retro bloom, nostalgic atmosphere' },
  { label: 'Photorealistic Isometric Miniature', value: 'Tilt-shift isometric miniature world, detailed macro lighting, vibrant diorama' },
]

const VOICES = [
  { label: 'Friendly Storyteller (Nova)', value: 'Friendly Storyteller (Nova)' },
  { label: 'Deep Cyberpunk Narrator (Onyx)', value: 'Deep Cyberpunk Voice (Onyx)' },
  { label: 'Dramatic Documentary (Echo)', value: 'Dramatic Narrator (Echo)' },
  { label: 'Cosmic Guide (Alloy)', value: 'Cosmic Guide (Alloy)' },
  { label: 'High-Energy Motivational (Fable)', value: 'Powerful Motivational Speaker (Fable)' },
  { label: 'Soft ASMR Whispers (Shimmer)', value: 'Soft ASMR Whispers (Shimmer)' },
]

export function StudioControls({
  format,
  setFormat,
  style,
  setStyle,
  voice,
  setVoice,
  prompt,
  setPrompt,
  onRunPipeline,
  isGenerating,
  onSelectPreset
}: StudioControlsProps) {
  const [activeTab, setActiveTab] = useState<'create' | 'presets'>('create')

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
      {/* Tab Switcher */}
      <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800/80">
        <button
          type="button"
          onClick={() => setActiveTab('create')}
          className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'create'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Creative Engine
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('presets')}
          className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'presets'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Pro Templates ({PRESETS.length})
        </button>
      </div>

      {activeTab === 'create' ? (
        <div className="space-y-4">
          {/* Format selection */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
              <span>Aspect & Format</span>
              <span className="text-[10px] text-slate-500 font-mono">YouTube Standard</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat('16:9')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                  format === '16:9'
                    ? 'bg-indigo-950/60 border-indigo-500 text-indigo-300 ring-1 ring-indigo-500'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div className="w-4 h-2.5 border border-current rounded-xs" />
                <span>Video (16:9)</span>
              </button>
              <button
                type="button"
                onClick={() => setFormat('9:16')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                  format === '9:16'
                    ? 'bg-indigo-950/60 border-indigo-500 text-indigo-300 ring-1 ring-indigo-500'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div className="w-2.5 h-4 border border-current rounded-xs" />
                <span>Shorts (9:16)</span>
              </button>
            </div>
          </div>

          {/* Style Archetype */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-indigo-400" />
              Visual Style Archetype
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition"
            >
              {STYLES.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label}
                </option>
              ))}
            </select>
          </div>

          {/* Voice Engine */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-indigo-400" />
              AI Voiceover Model
            </label>
            <select
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition"
            >
              {VOICES.map((vc) => (
                <option key={vc.value} value={vc.value}>
                  {vc.label}
                </option>
              ))}
            </select>
          </div>

          {/* Prompt Description */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
                Idea & Visual Narrative Prompt
              </label>
              <button
                type="button"
                onClick={() => {
                  const randomPreset = PRESETS[Math.floor(Math.random() * PRESETS.length)]
                  onSelectPreset(randomPreset)
                }}
                className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                Surprise Me
              </button>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Ex: A friendly yellow truck driving through candy hills, counting numbers 1 to 10..."
              className="w-full p-3 bg-slate-800/90 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none"
            />
          </div>

          {/* Submit Action */}
          <button
            type="button"
            onClick={onRunPipeline}
            disabled={isGenerating || !prompt.trim()}
            className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 shadow-xl ${
              isGenerating || !prompt.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-emerald-600/30 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0'
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Video Pipeline...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>🚀 Run AI Video Pipeline</span>
              </>
            )}
          </button>
        </div>
      ) : (
        /* Presets list */
        <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
          {PRESETS.map((preset) => (
            <div
              key={preset.id}
              onClick={() => {
                onSelectPreset(preset)
                setActiveTab('create')
              }}
              className="group p-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/60 transition cursor-pointer flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 group-hover:text-indigo-300 transition">
                  {preset.name}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                  {preset.format}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {preset.prompt}
              </p>
              <div className="flex items-center justify-between pt-1 text-[10px] text-indigo-400">
                <span>{preset.category}</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition">
                  Load Template <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
