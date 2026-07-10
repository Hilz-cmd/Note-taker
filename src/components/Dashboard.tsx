import { CheckSquare, Trophy, Sparkles } from 'lucide-react'

interface DashboardProps {
  totalNotes: number
  completedTasks: number
  totalTasks: number
}

const weeklyActivity = [
  { day: 'Mon', tasks: 4 },
  { day: 'Tue', tasks: 12 },
  { day: 'Wed', tasks: 15 },
  { day: 'Thu', tasks: 8 },
  { day: 'Fri', tasks: 19 },
  { day: 'Sat', tasks: 5 },
  { day: 'Sun', tasks: 2 },
]

export function Dashboard({ totalNotes, completedTasks, totalTasks }: DashboardProps) {
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const maxTasks = Math.max(...weeklyActivity.map((a) => a.tasks), 1)

  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="flex justify-between items-center mt-4">
        <div>
          <span className="text-gray-400 text-xs tracking-wider uppercase font-medium">Dashboard</span>
          <h1 className="text-3xl font-extrabold text-white mt-1 flex items-center gap-2">
            Hello, Derek Doyle <span className="inline-block animate-bounce">👋</span>
          </h1>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="px-5 py-1.5 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-md shadow-blue-500/20">
          Overview
        </button>
        <button className="px-5 py-1.5 rounded-full text-xs font-medium bg-[#111427] text-gray-400 hover:text-white border border-white/5">
          Productivity
        </button>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-r from-[#1E1B4B] to-[#311042] rounded-3xl p-6 border border-white/10 shadow-lg">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">Priority Task Progress</h3>
            <p className="text-gray-400 text-xs mt-1">
              {completedTasks}/{totalTasks} is completed
            </p>
          </div>
          <span className="text-xs bg-white/10 text-white py-1 px-2.5 rounded-full backdrop-blur-md border border-white/5 font-semibold">
            Active
          </span>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#5EEAD4] to-[#C084FC] h-full rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-white font-bold text-sm tracking-wide shrink-0">{percentage}%</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="bg-[#111427] rounded-2xl p-4 flex items-center justify-between border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold">Total Note Tasks</p>
              <p className="text-white font-extrabold text-sm mt-0.5">{totalTasks}</p>
            </div>
          </div>
        </div>

        <div className="bg-[#111427] rounded-2xl p-4 flex items-center justify-between border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-500/10 text-green-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold">Completed Milestones</p>
              <p className="text-white font-extrabold text-sm mt-0.5">{completedTasks}</p>
            </div>
          </div>
        </div>

        <div className="bg-[#111427] rounded-2xl p-4 flex items-center justify-between border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold">Personal Collections</p>
              <p className="text-white font-extrabold text-sm mt-0.5">{totalNotes} Notebooks</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#111427] rounded-3xl p-6 border border-white/5">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h4 className="text-white font-bold text-sm">Note Activities</h4>
            <p className="text-gray-400 text-xs mt-0.5">Last 7 Days activity summary</p>
          </div>
          <span className="text-xs text-blue-400 font-bold">View full</span>
        </div>

        <div className="flex items-end justify-between h-28 pt-4 px-2">
          {weeklyActivity.map((act, index) => {
            const barHeight = Math.min((act.tasks / maxTasks) * 100, 100)
            return (
              <div key={index} className="flex flex-col items-center gap-2 group w-9">
                <div className="relative w-full flex items-end justify-center h-20">
                  <span className="absolute -top-6 bg-black/80 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {act.tasks} tasks
                  </span>
                  <div
                    className="w-3 bg-gradient-to-t from-blue-600 to-purple-500 rounded-full transition-all duration-500 group-hover:opacity-80 cursor-pointer"
                    style={{ height: `${barHeight}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500">{act.day}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
