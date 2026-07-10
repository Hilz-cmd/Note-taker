import { useState } from 'react'
import { Plus, X, MoreHorizontal, Square, CheckSquare } from 'lucide-react'

interface Task {
  id: string
  text: string
  done: boolean
}

interface Note {
  id: string
  title: string
  tasks: Task[]
  tag: string
  color: string
  createdAt: number
}

interface NotesManagerProps {
  notes: Note[]
  setNotes: (notes: Note[]) => void
}

const TAG_COLORS: Record<string, string> = {
  Work: 'bg-blue-500/20 text-blue-400',
  Personal: 'bg-green-500/20 text-green-400',
  Ideas: 'bg-purple-500/20 text-purple-400',
  Urgent: 'bg-red-500/20 text-red-400',
}

const NOTE_COLORS = [
  'bg-[#111427]',
  'bg-[#1a1430]',
  'bg-[#141d2e]',
  'bg-[#2a1520]',
  'bg-[#15241a]',
]

export function NotesManager({ notes, setNotes }: NotesManagerProps) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'New Note',
      tasks: [],
      tag: 'Personal',
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      createdAt: Date.now(),
    }
    setNotes([newNote, ...notes])
    setExpanded(newNote.id)
    setEditingTitle('New Note')
  }

  const deleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id))
    if (expanded === id) setExpanded(null)
  }

  const updateTitle = (id: string, title: string) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, title } : n)))
  }

  const addTask = (noteId: string) => {
    const task: Task = {
      id: Date.now().toString(),
      text: '',
      done: false,
    }
    setNotes(
      notes.map((n) =>
        n.id === noteId ? { ...n, tasks: [...n.tasks, task] } : n
      )
    )
  }

  const toggleTask = (noteId: string, taskId: string) => {
    setNotes(
      notes.map((n) =>
        n.id === noteId
          ? {
              ...n,
              tasks: n.tasks.map((t) =>
                t.id === taskId ? { ...t, done: !t.done } : t
              ),
            }
          : n
      )
    )
  }

  const updateTaskText = (noteId: string, taskId: string, text: string) => {
    setNotes(
      notes.map((n) =>
        n.id === noteId
          ? {
              ...n,
              tasks: n.tasks.map((t) =>
                t.id === taskId ? { ...t, text } : t
              ),
            }
          : n
      )
    )
  }

  const deleteTask = (noteId: string, taskId: string) => {
    setNotes(
      notes.map((n) =>
        n.id === noteId
          ? { ...n, tasks: n.tasks.filter((t) => t.id !== taskId) }
          : n
      )
    )
  }

  const completedCount = (note: Note) => note.tasks.filter((t) => t.done).length

  return (
    <div className="pb-24">
      <div className="flex justify-between items-center mt-4 mb-6">
        <h1 className="text-2xl font-extrabold text-white">My Notes</h1>
        <button
          onClick={addNote}
          className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`${note.color} rounded-3xl p-5 border border-white/5 transition-all duration-200`}
          >
            <div className="flex items-start justify-between">
              {expanded === note.id ? (
                <input
                  value={editingTitle}
                  onChange={(e) => {
                    setEditingTitle(e.target.value)
                    updateTitle(note.id, e.target.value)
                  }}
                  onBlur={() => setExpanded(null)}
                  className="bg-transparent text-white font-bold text-lg outline-none border-b border-blue-500/30 pb-1 w-full mr-3"
                  autoFocus
                />
              ) : (
                <h3
                  className="text-white font-bold text-lg cursor-pointer"
                  onClick={() => {
                    setExpanded(note.id)
                    setEditingTitle(note.title)
                  }}
                >
                  {note.title}
                </h3>
              )}
              <button
                onClick={() => deleteNote(note.id)}
                className="text-gray-500 hover:text-red-400 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {note.tasks.length > 0 && (
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {completedCount(note)}/{note.tasks.length} done
                </span>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2">
              {note.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 group"
                >
                  <button
                    onClick={() => toggleTask(note.id, task.id)}
                    className="shrink-0 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {task.done ? (
                      <CheckSquare className="w-5 h-5 text-blue-400" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                  <input
                    value={task.text}
                    onChange={(e) => updateTaskText(note.id, task.id, e.target.value)}
                    placeholder="Write a task..."
                    className={`bg-transparent text-sm outline-none flex-1 border-b border-transparent focus:border-blue-500/20 pb-0.5 ${
                      task.done ? 'line-through text-gray-500' : 'text-gray-200'
                    }`}
                  />
                  <button
                    onClick={() => deleteTask(note.id, task.id)}
                    className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => addTask(note.id)}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add task
              </button>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    TAG_COLORS[note.tag] || 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  {note.tag}
                </span>
                <button className="text-gray-500 hover:text-gray-300 transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {notes.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-sm">No notes yet. Tap + to create one!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export type { Note, Task }
