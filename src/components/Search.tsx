import { useState } from 'react'
import { Search as SearchIcon, X, Square, CheckSquare } from 'lucide-react'
import type { Note } from './NotesManager'

interface SearchProps {
  notes: Note[]
  onToggleTask: (noteId: string, taskId: string) => void
}

const FILTERS = ['All', 'Tasks', 'Notes', 'Completed']

export function Search({ notes, onToggleTask }: SearchProps) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredNotes = notes.filter((note) => {
    const matchesQuery =
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.tasks.some((t) => t.text.toLowerCase().includes(query.toLowerCase())) ||
      note.tag.toLowerCase().includes(query.toLowerCase())

    if (activeFilter === 'Tasks') return matchesQuery && note.tasks.length > 0
    if (activeFilter === 'Notes') return matchesQuery && note.title.length > 0
    if (activeFilter === 'Completed') {
      return matchesQuery && note.tasks.length > 0 && note.tasks.every((t) => t.done)
    }
    return matchesQuery
  })

  return (
    <div className="pb-24">
      <div className="mt-4 mb-6">
        <h1 className="text-2xl font-extrabold text-white mb-1">Search</h1>
        <p className="text-gray-400 text-xs">Find notes and tasks quickly</p>
      </div>

      <div className="relative mb-5">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes, tasks, tags..."
          className="w-full bg-[#111427] border border-white/5 rounded-2xl py-3.5 pl-11 pr-10 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500/30 transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeFilter === filter
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-[#111427] text-gray-400 border border-white/5 hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className="bg-[#111427] rounded-2xl p-4 border border-white/5 group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-white font-semibold text-sm">{note.title}</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium">
                {note.tag}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {note.tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-2.5 py-0.5">
                  <button
                    onClick={() => onToggleTask(note.id, task.id)}
                    className="shrink-0 text-gray-500 hover:text-blue-400 transition-colors"
                  >
                    {task.done ? (
                      <CheckSquare className="w-4 h-4 text-blue-400" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                  <span
                    className={`text-xs ${
                      task.done ? 'line-through text-gray-500' : 'text-gray-300'
                    }`}
                  >
                    {task.text || 'Untitled task'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {filteredNotes.length === 0 && query && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">No results found for "{query}"</p>
          </div>
        )}
      </div>
    </div>
  )
}
