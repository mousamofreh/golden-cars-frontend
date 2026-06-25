'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import Link from 'next/link'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    total_orders: 0,
    pending_orders: 0,
    confirmed_orders: 0,
    processing_orders: 0,
    shipped_orders: 0,
    delivered_orders: 0,
    cancelled_orders: 0,
    total_spent: 0,
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchOrders()
    fetchStatistics()
  }, [currentPage])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/orders?page=${currentPage}&per_page=10`)
      if (response.data?.data) {
        setOrders(response.data.data.data || [])
        setTotalPages(response.data.data.last_page || 1)
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStatistics = async () => {
    try {
      const response = await apiClient.get('/orders/statistics')
      if (response.data?.data) {
        setStats(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch statistics:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'processing':
        return 'bg-purple-100 text-purple-800'
      case 'shipped':
        return 'bg-indigo-100 text-indigo-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      pending: 'قيد الانتظار',
      confirmed: 'مؤكد',
      processing: 'قيد المعالجة',
      shipped: 'مشحون',
      delivered: 'مسلم',
      cancelled: 'ملغى',
    }
    return labels[status] || status
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-navy-900">طلباتي</h1>
          <p className="text-gray-600 mt-2">إدارة جميع طلباتك والسيارات المطلوبة</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="إجمالي الطلبات"
            value={stats.total_orders}
            icon="📦"
            color="bg-blue-50"
          />
          <StatCard
            label="قيد الانتظار"
            value={stats.pending_orders}
            icon="⏳"
            color="bg-yellow-50"
          />
          <StatCard
            label="المسلمة"
            value={stats.delivered_orders}
            icon="✅"
            color="bg-green-50"
          />
          <StatCard
            label="إجمالي المصروفات"
            value={`${stats.total_spent?.toLocaleString()} ريال`}
            icon="💰"
            color="bg-golden-50"
          />
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-navy-900">الطلبات الأخيرة</h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
                <p className="mt-4 text-gray-600">جاري التحميل...</p>
              </div>
            </div>
          ) : orders.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        رقم الطلب
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        السيارة
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        المبلغ
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        الحالة
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        التاريخ
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-sm font-semibold text-navy-900">
                          {order.order_number}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {order.car?.brand} {order.car?.model}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-golden-500">
                          {order.total_amount?.toLocaleString()} ريال
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                              order.status
                            )}`}
                          >
                            {getStatusLabel(order.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(order.created_at).toLocaleDateString('ar-SA')}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <Link
                            href={`/dashboard/orders/${order.id}`}
                            className="text-golden-500 hover:text-golden-600 font-semibold"
                          >
                            عرض التفاصيل
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 font-semibold"
                  >
                    السابق
                  </button>
                  <span className="text-sm text-gray-600">
                    الصفحة {currentPage} من {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 font-semibold"
                  >
                    التالي
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">لا توجد طلبات حتى الآن</p>
              <Link
                href="/cars"
                className="text-golden-500 hover:text-golden-600 font-semibold mt-4 inline-block"
              >
                ابدأ بطلب سيارة الآن
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string
  value: string | number
  icon: string
  color: string
}) {
  return (
    <div className={`${color} rounded-lg p-6 border border-gray-200`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-navy-900">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  )
}
