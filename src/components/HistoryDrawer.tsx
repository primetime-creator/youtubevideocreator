import { useState } from 'react'
import { VideoProject } from '@/types'
import { History, Play, Trash2, Youtube, Calendar, Sparkles, ExternalLink } from 'lucide-react'

interface HistoryDrawerProps {
  isOpen: boolean
  onClose: () => void
  projects: VideoProject[]
  onSelectProject: (project: VideoProject) => void
  onDeleteProject: (id: string) => void
}

export function HistoryDrawer({ isOpen, onClose, projects, onSelectProject, onDeleteProject }: HistoryDrawerProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fade-in flex justify-end">
      <div 
        className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl animate-slide-left"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Project Archive & History</h3>
              <p className="text-[11px] text-slate-400">{projects.length} Saved Generations</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-slate-500">
              <Sparkles className="w-8 h-8 text-slate-700 mb-2" />
              <p className="text-xs font-semibold text-slate-400">No Projects Found</p>
              <p className="text-[11px] text-slate-600 max-w-[200px] mt-1">
                Generated videos and metadata packages will appear here.
              </p>
            </div>
          ) : (
            projects.map(proj => (
              <div 
                key={proj.id}
                className="group relative bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/50 rounded-xl p-3.5 transition flex flex-col gap-2 cursor-pointer"
                onClick={() => {
                  onSelectProject(proj)
                  onClose()
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-200 group-hover:text-indigo-300 transition line-clamp-1">
                    {proj.title}
                  </h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize shrink-0 ${
                    proj.status === 'published' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}>
                    {proj.status}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {proj.prompt}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-700/40">
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" />
                    {new Date(proj.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                      {proj.format}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteProject(proj.id)
                      }}
                      className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-700/50 transition"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
