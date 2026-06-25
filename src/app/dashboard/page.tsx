'use client'

import { useAuthStore } from '@/lib/store'

export default function DashboardPage() {
  const { user } = useAuthStore()

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-golden-500 to-golden-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">أهلا وسهلا، {user?.first_name}!</h1>
        <p className="text-golden-100">مرحبا بك في لوحة تحكم جولدن كارز</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="السيارات المتاحة"
          value="24"
          icon="🚗"
          color="blue"
        />
        <StatCard
          title="الطلبات النشطة"
          value="8"
          icon="📦"
          color="green"
        />
        <StatCard
          title="المدفوعات المعلقة"
          value="3"
          icon="💳"
          color="orange"
        />
        <StatCard
          title="الشحنات الجارية"
          value="5"
          icon="🚚"
          color="purple"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-navy-900 mb-4">الطلبات الأخيرة</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">رقم الطلب</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">السيارة</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">الحالة</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">#ORD-001</td>
                <td className="py-3 px-4">Toyota Camry 2024</td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                    مكتمل
                  </span>
                </td>
                <td className="py-3 px-4">2026-06-20</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">#ORD-002</td>
                <td className="py-3 px-4">Honda Civic 2023</td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                    قيد المعالجة
                  </span>
                </td>
                <td className="py-3 px-4">2026-06-22</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Your Role */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-navy-900 mb-4">معلومات الحساب</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">البريد الإلكتروني</p>
            <p className="text-lg font-semibold text-navy-900">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">رقم الهاتف</p>
            <p className="text-lg font-semibold text-navy-900">{user?.phone}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">الأدوار</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {user?.roles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 bg-golden-100 text-golden-800 rounded-full text-xs font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600">رصيد المحفظة</p>
            <p className="text-lg font-semibold text-navy-900">{user?.wallet_balance} ريال</p>
          </div>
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
}: {
  title: string
  value: string
  icon: string
  color: 'blue' | 'green' | 'orange' | 'purple'
}) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    orange: 'bg-orange-50 border-orange-200',
    purple: 'bg-purple-50 border-purple-200',
  }

  return (
    <div className={`${colorClasses[color]} border rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-navy-900 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  )
}
