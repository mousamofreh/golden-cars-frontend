'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store'
import { apiClient } from '@/lib/api'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { user, token, logout } = useAuthStore()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      router.push('/login')
    } else {
      setIsLoading(false)
    }
  }, [token, router])

  const handleLogout = async () => {
    try {
      await apiClient.logout()
      logout()
      router.push('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-navy-900 text-white transition-all duration-300 overflow-y-auto`}
      >
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold text-golden-500">Golden</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-navy-800 rounded"
          >
            ☰
          </button>
        </div>

        <nav className="mt-8 space-y-2 px-4">
          <NavLink href="/dashboard" label="لوحة التحكم" icon="📊" open={sidebarOpen} />
          <NavLink href="/dashboard/cars" label="السيارات" icon="🚗" open={sidebarOpen} />
          <NavLink href="/dashboard/orders" label="الطلبات" icon="📦" open={sidebarOpen} />
          <NavLink href="/dashboard/payments" label="المدفوعات" icon="💳" open={sidebarOpen} />
          <NavLink href="/dashboard/shipments" label="الشحنات" icon="🚚" open={sidebarOpen} />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-navy-800">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-sm font-semibold transition"
          >
            {sidebarOpen ? 'تسجيل الخروج' : '🚪'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-navy-900">لوحة التحكم</h2>
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="text-right">
              <p className="text-sm font-semibold text-navy-900">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <div className="w-10 h-10 bg-golden-500 rounded-full flex items-center justify-center text-white font-bold">
              {user?.first_name?.[0]}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}

function NavLink({
  href,
  label,
  icon,
  open,
}: {
  href: string
  label: string
  icon: string
  open: boolean
}) {
  return (
    <Link
      href={href}
      className="flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg hover:bg-navy-800 transition text-sm"
    >
      <span className="text-xl">{icon}</span>
      {open && <span>{label}</span>}
    </Link>
  )
}
