"use client"

import { useEffect, useState } from "react"
import { liveNotifications } from "@/lib/products"
import { Bell } from "lucide-react"

export function LiveNotification() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const show = () => {
      setVisible(true)
      setTimeout(() => {
        setVisible(false)
        setTimeout(() => {
          setCurrent((prev) => (prev + 1) % liveNotifications.length)
          show()
        }, 3000)
      }, 5000)
    }

    const initial = setTimeout(show, 2000)
    return () => clearTimeout(initial)
  }, [])

  const notification = liveNotifications[current]

  return (
    <div
      className={`fixed bottom-20 left-4 z-50 flex items-center gap-3 rounded-lg border border-border bg-[#2a1515] px-4 py-3 shadow-2xl transition-all duration-500 ${
        visible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
      }`}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
        <Bell className="h-4 w-4 text-primary-foreground" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">
          {notification.name} comprou agora
        </p>
        <p className="text-xs font-medium uppercase text-muted-foreground">{notification.product}</p>
      </div>
    </div>
  )
}
