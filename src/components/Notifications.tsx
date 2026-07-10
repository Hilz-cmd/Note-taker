import { Bell, CheckCircle, FileText, UserPlus } from 'lucide-react'

interface NotificationItem {
  id: string
  type: 'task_done' | 'note_created' | 'mention'
  user: string
  message: string
  time: string
  read: boolean
}

const defaultNotifications: NotificationItem[] = [
  {
    id: '1',
    type: 'task_done',
    user: 'You',
    message: 'Completed "Review project plan" task',
    time: '2 min ago',
    read: false,
  },
  {
    id: '2',
    type: 'note_created',
    user: 'You',
    message: 'Created "Weekly Meeting Notes" notebook',
    time: '15 min ago',
    read: false,
  },
  {
    id: '3',
    type: 'mention',
    user: 'Benjamin Poole',
    message: 'Mentioned you in Unity Gaming project',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '4',
    type: 'task_done',
    user: 'You',
    message: 'Completed "Design the landing page" milestone',
    time: '3 hours ago',
    read: true,
  },
  {
    id: '5',
    type: 'note_created',
    user: 'You',
    message: 'Added "App Ideas Q3" to your collections',
    time: '5 hours ago',
    read: true,
  },
]

const iconMap = {
  task_done: CheckCircle,
  note_created: FileText,
  mention: UserPlus,
}

const iconBgMap = {
  task_done: 'bg-green-500/10 text-green-400',
  note_created: 'bg-blue-500/10 text-blue-400',
  mention: 'bg-purple-500/10 text-purple-400',
}

export function Notifications() {
  return (
    <div className="pb-24">
      <div className="flex justify-between items-center mt-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Notifications</h1>
          <p className="text-gray-400 text-xs mt-0.5">Stay updated with your activity</p>
        </div>
        <Bell className="w-5 h-5 text-gray-400" />
      </div>

      <div className="flex flex-col gap-3">
        {defaultNotifications.map((notif) => {
          const Icon = iconMap[notif.type]
          return (
            <div
              key={notif.id}
              className={`bg-[#111427] rounded-2xl p-4 border border-white/5 flex items-start gap-3 transition-all hover:border-white/10 ${
                !notif.read ? 'border-l-2 border-l-blue-500' : ''
              }`}
            >
              <div
                className={`p-2.5 rounded-xl shrink-0 ${iconBgMap[notif.type]}`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">
                  {notif.user}
                </p>
                <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">
                  {notif.message}
                </p>
                <p className="text-gray-600 text-[10px] mt-1.5">{notif.time}</p>
              </div>

              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export type { NotificationItem }
