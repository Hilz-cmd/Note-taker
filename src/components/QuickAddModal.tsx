import { useState } from 'react'
import { X } from 'lucide-react'

interface QuickAddModalProps {
  open: boolean
  onClose: () => void
  onSave: (title: string, tag: string) => void
}

const TAGS = ['Personal', 'Work', 'Ideas', 'Urgent']

export function QuickAddModal({ open, onClose, onSave }: QuickAddModalProps) {
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('Personal')

  if (!open) return null

  const handleSave = () => {
    if (!title.trim()) return
    onSave(title.trim(), tag)
    setTitle('')
    setTag('Personal')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#111427] rounded-t-3xl sm:rounded-3xl border border-white/5 p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-white">New Note</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500/30 transition-colors mb-4"
          autoFocus
        />

        <div className="flex gap-2 mb-6">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                tag === t
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm text-gray-400 bg-white/5 hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}
