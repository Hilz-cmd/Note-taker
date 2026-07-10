import { useState, useEffect, useCallback } from 'react'
import { BottomNav } from './components/BottomNav'
import { Dashboard } from './components/Dashboard'
import { NotesManager } from './components/NotesManager'
import { Search } from './components/Search'
import { Notifications } from './components/Notifications'
import { QuickAddModal } from './components/QuickAddModal'
import type { Note } from './components/NotesManager'

function App() {
  const [tab, setTab] = useState('dashboard')
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [notes, setNotesState] = useState<Note[]>(() => {
    try {
      const stored = localStorage.getItem('notes')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  const saveNotes = useCallback((updated: Note[]) => {
    setNotesState(updated)
    localStorage.setItem('notes', JSON.stringify(updated))
  }, [])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const totalTasks = notes.reduce((acc, n) => acc + n.tasks.length, 0)
  const completedTasks = notes.reduce(
    (acc, n) => acc + n.tasks.filter((t) => t.done).length,
    0
  )
  const unreadCount = 1

  const toggleTask = (noteId: string, taskId: string) => {
    setNotesState((prev) =>
      prev.map((n) =>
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

  const handleQuickAdd = (title: string, tag: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      tasks: [],
      tag,
      color: 'bg-[#111427]',
      createdAt: Date.now(),
    }
    setNotesState((prev) => [newNote, ...prev])
    setQuickAddOpen(false)
    setTab('notes')
  }

  return (
    <div className="min-h-screen bg-bg-deep text-white max-w-md mx-auto px-5 relative">
      {tab === 'dashboard' && (
        <Dashboard
          totalNotes={notes.length}
          completedTasks={completedTasks}
          totalTasks={totalTasks}
        />
      )}

      {tab === 'notes' && (
        <NotesManager notes={notes} setNotes={saveNotes} />
      )}

      {tab === 'search' && (
        <Search notes={notes} onToggleTask={toggleTask} />
      )}

      {tab === 'notifications' && <Notifications />}

      <BottomNav
        currentTab={tab}
        setTab={setTab}
        onQuickAdd={() => setQuickAddOpen(true)}
        unreadCount={unreadCount}
      />

      <QuickAddModal
        open={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        onSave={handleQuickAdd}
      />
    </div>
  )
}

export default App
