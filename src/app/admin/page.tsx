'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total_users: 0,
    total_cars: 0,
    total_orders: 0,
    total_revenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await apiClient.get('/admin/dashboard')
      if (response.data?.data) {
        setStats(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-golden-500 to-golden-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
        <p className="text-golden-100">إدارة شاملة لجميع جوانب النظام</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي المستخدمين"
          value={stats.total_users}
          icon="👥"
          color="blue"
          link="/admin/users"
        />
        <StatCard
          title="إجمالي السيارات"
          value={stats.total_cars}
          icon="🚗"
          color="green"
          link="/admin/cars"
        />
        <StatCard
          title="إجمالي الطلبات"
          value={stats.total_orders}
          icon="📦"
          color="orange"
          link="/admin/orders"
        />
        <StatCard
          title="إجمالي الإيرادات"
          value={`${stats.total_revenue.toLocaleString()} ريال`}
          icon="💰"
          color="purple"
          link="/admin/reports"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <QuickActionCard
          title="إضافة مستخدم جديد"
          description="إنشاء حساب مستخدم جديد في النظام"
          icon="➕"
          link="/admin/users"
          buttonText="إضافة"
        />
        <QuickActionCard
          title="إضافة سيارة جديدة"
          description="إضافة سيارة جديدة إلى المعرض"
          icon="🚗"
          link="/admin/cars/create"
          buttonText="إضافة"
        />
        <QuickActionCard
          title="عرض الطلبات"
          description="إدارة وتتبع جميع الطلبات"
          icon="📦"
          link="/admin/orders"
          buttonText="عرض"
        />
        <QuickActionCard
          title="التقارير والإحصائيات"
          description="عرض التقارير المالية والإحصائيات"
          icon="📈"
          link="/admin/reports"
          buttonText="عرض"
        />
      </div>

      {/* System Health */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-navy-900 mb-4">حالة النظام</h2>
        <div className="space-y-4">
          <HealthItem label="قاعدة البيانات" status="متصل" color="green" />
          <HealthItem label="خادم البريد" status="متصل" color="green" />
          <HealthItem label="خدمة الدفع" status="متصل" color="green" />
          <HealthItem label="خدمة الشحن" status="متصل" color="green" />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-navy-900 mb-4">النشاط الأخير</h2>
        <div className="space-y-3">
          <ActivityItem
            action="تم إضافة مستخدم جديد"
            user="أحمد محمد"
            time="منذ 5 دقائق"
          />
          <ActivityItem
            action="تم تحديث سيارة"
            user="فاطمة علي"
            time="منذ ساعة"
          />
          <ActivityItem
            action="تم إنشاء طلب جديد"
            user="محمود سالم"
            time="منذ ساعتين"
          />
          <ActivityItem
            action="تم تغيير حالة الطلب"
            user="نور الدين"
            time="منذ 3 ساعات"
          />
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  color,
  link,
}: {
  title: string
  value: number | string
  icon: string
  color: 'blue' | 'green' | 'orange' | 'purple'
  link: string
}) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    orange: 'bg-orange-50 border-orange-200',
    purple: 'bg-purple-50 border-purple-200',
  }

  return (
    <a
      href={link}
      className={`${colorClasses[color]} border rounded-lg p-6 hover:shadow-lg transition cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-navy-900 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </a>
  )
}

function QuickActionCard({
  title,
  description,
  icon,
  link,
  buttonText,
}: {
  title: string
  description: string
  icon: string
  link: string
  buttonText: string
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-navy-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
      <a
        href={link}
        className="inline-block mt-4 px-4 py-2 bg-golden-500 hover:bg-golden-600 text-white rounded-lg font-semibold transition"
      >
        {buttonText}
      </a>
    </div>
  )
}

function HealthItem({
  label,
  status,
  color,
}: {
  label: string
  status: string
  color: 'green' | 'yellow' | 'red'
}) {
  const colorClasses = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
  }

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colorClasses[color]}`}>
        {status}
      </span>
    </div>
  )
}

function ActivityItem({
  action,
  user,
  time,
}: {
  action: string
  user: string
  time: string
}) {
  return (
    <div className="flex items-start space-x-3 space-x-reverse p-3 bg-gray-50 rounded">
      <div className="flex-1">
        <p className="text-sm font-medium text-navy-900">{action}</p>
        <p className="text-xs text-gray-600 mt-1">
          بواسطة <span className="font-semibold">{user}</span> • {time}
        </p>
      </div>
    </div>
  )
}
