import { ProtectedRoute } from "@/components/auth/protected-route"
import { useEffect, useState } from "react"
import { jsonFetch } from '@/lib/api'

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    jsonFetch('/api/notifications')
      .then(d => { setNotifs(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return (
    <ProtectedRoute>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Notifications</h2>
        {loading ? (
          <div className="text-muted-foreground animate-pulse">Chargement...</div>
        ) : notifs.length === 0 ? (
          <div className="text-muted-foreground">Aucune notification.</div>
        ) : (
          <div className="space-y-3">
            {notifs.map(n => (
              <div key={n.id} className="p-3 border rounded-md">
                <div className="font-medium">{n.title}</div>
                <div className="text-sm text-muted-foreground">{n.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
