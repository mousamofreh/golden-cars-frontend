'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store'
import { apiClient } from '@/lib/api'

export default function AdminLayout({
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
    } else if (!user?.roles?.includes('admin') && !user?.roles?.includes('super_admin')) {
      router.push('/dashboard')
    } else {
      setIsLoading(false)
    }
  }, [token, user, router])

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
        } bg-navy-900 text-white transition-all duration-300 overflow-y-auto shadow-lg`}
      >
        <div className="p-4 flex items-center justify-between border-b border-navy-800">
          {sidebarOpen && <h1 className="text-xl font-bold text-golden-500">Golden Admin</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-navy-800 rounded transition"
          >
            ☰
          </button>
        </div>

        <nav className="mt-8 space-y-2 px-4">
          {/* Dashboard */}
          <NavLink 
            href="/admin" 
            label="لوحة التحكم" 
            icon="📊" 
            open={sidebarOpen} 
          />

          {/* Users Management */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase px-4 py-2 mt-4">
              {sidebarOpen && 'إدارة المستخدمين'}
            </div>
            <NavLink 
              href="/admin/users" 
              label="المستخدمون" 
              icon="👥" 
              open={sidebarOpen} 
            />
            <NavLink 
              href="/admin/roles" 
              label="الأدوار والصلاحيات" 
              icon="🔐" 
              open={sidebarOpen} 
            />
          </div>

          {/* Cars Management */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase px-4 py-2 mt-4">
              {sidebarOpen && 'إدارة السيارات'}
            </div>
            <NavLink 
              href="/admin/cars" 
              label="السيارات" 
              icon="🚗" 
              open={sidebarOpen} 
            />
            <NavLink 
              href="/admin/cars/create" 
              label="إضافة سيارة" 
              icon="➕" 
              open={sidebarOpen} 
            />
          </div>

          {/* Orders Management */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase px-4 py-2 mt-4">
              {sidebarOpen && 'إدارة الطلبات'}
            </div>
            <NavLink 
              href="/admin/orders" 
              label="الطلبات" 
              icon="📦" 
              open={sidebarOpen} 
            />
            <NavLink 
              href="/admin/payments" 
              label="المدفوعات" 
              icon="💳" 
              open={sidebarOpen} 
            />
          </div>

          {/* Logistics */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase px-4 py-2 mt-4">
              {sidebarOpen && 'اللوجستيات'}
            </div>
            <NavLink 
              href="/admin/shipments" 
              label="الشحنات" 
              icon="🚚" 
              open={sidebarOpen} 
            />
            <NavLink 
              href="/admin/auctions" 
              label="المزادات" 
              icon="🔨" 
              open={sidebarOpen} 
            />
          </div>

          {/* Reports */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase px-4 py-2 mt-4">
              {sidebarOpen && 'التقارير'}
            </div>
            <NavLink 
              href="/admin/reports" 
              label="التقارير" 
              icon="📈" 
              open={sidebarOpen} 
            />
            <NavLink 
              href="/admin/audit-logs" 
              label="سجلات التدقيق" 
              icon="📋" 
              open={sidebarOpen} 
            />
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-navy-800 bg-navy-950">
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
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-2xl font-bold text-navy-900">لوحة تحكم الإدارة</h2>
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="text-right">
              <p className="text-sm font-semibold text-navy-900">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-xs text-gray-500">{user?.roles?.join(', ')}</p>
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
      className="flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg hover:bg-navy-800 transition text-sm font-medium"
    >
      <span className="text-xl">{icon}</span>
      {open && <span>{label}</span>}
    </Link>
  )
}
