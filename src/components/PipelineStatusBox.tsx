import { useState } from 'react'
import { Terminal, CheckCircle2, AlertCircle, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'

interface PipelineStatusBoxProps {
  stage: string
  logs: string[]
  isGenerating: boolean
  progressPercent: number
}

export function PipelineStatusBox({ stage, logs, isGenerating, progressPercent }: PipelineStatusBoxProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  if (!stage && logs.length === 0) return null

  return (
    <div className="bg-slate-900 border border-indigo-900/50 rounded-2xl overflow-hidden shadow-xl transition-all">
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-3 bg-indigo-950/40 border-b border-indigo-900/40 flex items-center justify-between cursor-pointer hover:bg-indigo-950/60 transition"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-bold text-indigo-300 font-mono flex items-center gap-2">
            AI Engine Pipeline Status
            {isGenerating && (
              <span className="text-[10px] bg-indigo-500/20 px-2 py-0.5 rounded-full text-indigo-300 border border-indigo-500/30">
                {progressPercent}% Complete
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-[11px] text-slate-400 font-mono truncate max-w-[220px]">
            {stage}
          </span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 bg-slate-950/80 font-mono text-[11px] space-y-1.5 max-h-48 overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className="flex items-start gap-2 text-slate-300 leading-relaxed">
              <span className="text-indigo-500 select-none">›</span>
              <span className={log.includes('✓') || log.includes('Success') ? 'text-emerald-400 font-semibold' : log.includes('!') ? 'text-amber-400' : 'text-slate-300'}>
                {log}
              </span>
            </div>
          ))}
          {isGenerating && (
            <div className="flex items-center gap-2 text-indigo-400 animate-pulse pt-1">
              <span className="select-none">›</span>
              <span>Processing neural layers...</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
