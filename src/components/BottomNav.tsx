import { LayoutGrid, FileText, Plus, Bell, Search } from 'lucide-react'

interface BottomNavProps {
  currentTab: string
  setTab: (tab: string) => void
  onQuickAdd: () => void
  unreadCount: number
}

export function BottomNav({ currentTab, setTab, onQuickAdd, unreadCount }: BottomNavProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-16 glass-nav rounded-3xl flex items-center justify-around px-4 z-40">
      <button
        onClick={() => setTab('dashboard')}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-all ${
          currentTab === 'dashboard' ? 'text-white scale-110' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        <LayoutGrid className="w-5 h-5" strokeWidth={2} />
      </button>

      <button
        onClick={() => setTab('notes')}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-all ${
          currentTab === 'notes' ? 'text-white scale-110' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        <FileText className="w-5 h-5" strokeWidth={2} />
      </button>

      <button
        onClick={onQuickAdd}
        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 transform transition active:scale-95 -translate-y-4"
      >
        <Plus className="w-6 h-6" strokeWidth={2.5} />
      </button>

      <button
        onClick={() => setTab('search')}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-all ${
          currentTab === 'search' ? 'text-white scale-110' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        <Search className="w-5 h-5" strokeWidth={2} />
      </button>

      <button
        onClick={() => setTab('notifications')}
        className={`relative flex flex-col items-center justify-center p-2 rounded-full transition-all ${
          currentTab === 'notifications' ? 'text-white scale-110' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        <Bell className="w-5 h-5" strokeWidth={2} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-[#111427] rounded-full" />
        )}
      </button>
    </div>
  )
}
