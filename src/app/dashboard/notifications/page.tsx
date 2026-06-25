'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchNotifications()
    fetchUnreadCount()
  }, [filter])

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      const params = filter === 'unread' ? { unread_only: true } : {}
      const response = await apiClient.get('/notifications', { params })
      if (response.data?.data) {
        setNotifications(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUnreadCount = async () => {
    try {
      const response = await apiClient.get('/notifications/unread-count')
      if (response.data?.data) {
        setUnreadCount(response.data.data.unread_count)
      }
    } catch (error) {
      console.error('Failed to fetch unread count:', error)
    }
  }

  const handleMarkAsRead = async (notificationId: number) => {
    try {
      await apiClient.post(`/notifications/${notificationId}/read`)
      fetchNotifications()
      fetchUnreadCount()
    } catch (error) {
      console.error('Failed to mark notification as read:', error)
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      await apiClient.post('/notifications/mark-all-read')
      fetchNotifications()
      fetchUnreadCount()
    } catch (error) {
      console.error('Failed to mark all as read:', error)
    }
  }

  const handleDelete = async (notificationId: number) => {
    try {
      await apiClient.delete(`/notifications/${notificationId}`)
      fetchNotifications()
      fetchUnreadCount()
    } catch (error) {
      console.error('Failed to delete notification:', error)
    }
  }

  const handleDeleteAll = async () => {
    if (confirm('هل أنت متأكد من حذف جميع الإشعارات؟')) {
      try {
        await apiClient.delete('/notifications')
        fetchNotifications()
        fetchUnreadCount()
      } catch (error) {
        console.error('Failed to delete all notifications:', error)
      }
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order_created':
        return '📦'
      case 'order_confirmed':
        return '✅'
      case 'order_shipped':
        return '🚚'
      case 'order_delivered':
        return '🎉'
      case 'payment_received':
        return '💳'
      case 'payment_verified':
        return '✔️'
      case 'shipment_updated':
        return '📍'
      default:
        return '🔔'
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'order_created':
        return 'bg-blue-50 border-blue-200'
      case 'order_confirmed':
        return 'bg-green-50 border-green-200'
      case 'order_shipped':
        return 'bg-purple-50 border-purple-200'
      case 'order_delivered':
        return 'bg-yellow-50 border-yellow-200'
      case 'payment_received':
        return 'bg-indigo-50 border-indigo-200'
      case 'payment_verified':
        return 'bg-emerald-50 border-emerald-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-navy-900">الإشعارات</h1>
            <p className="text-gray-600 mt-2">
              {unreadCount > 0 ? `لديك ${unreadCount} إشعارات جديدة` : 'لا توجد إشعارات جديدة'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="px-4 py-2 bg-golden-500 hover:bg-golden-600 text-white rounded-lg font-semibold transition"
            >
              تحديد الكل كمقروء
            </button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filter === 'all'
                ? 'bg-golden-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            جميع الإشعارات
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filter === 'unread'
                ? 'bg-golden-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            غير المقروءة ({unreadCount})
          </button>
        </div>

        {/* Notifications List */}
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
              <p className="mt-4 text-gray-600">جاري التحميل...</p>
            </div>
          </div>
        ) : notifications.length > 0 ? (
          <div className="space-y-4">
            {notifications.map((notification: any) => (
              <div
                key={notification.id}
                className={`border rounded-lg p-4 transition hover:shadow-md ${getNotificationColor(
                  notification.type
                )} ${!notification.read_at ? 'border-l-4' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <span className="text-3xl">{getNotificationIcon(notification.type)}</span>
                    <div className="flex-1">
                      <h3 className="font-bold text-navy-900 mb-1">{notification.title}</h3>
                      <p className="text-gray-700 mb-2">{notification.message}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(notification.created_at).toLocaleDateString('ar-SA', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notification.read_at && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="px-3 py-1 text-sm bg-golden-500 hover:bg-golden-600 text-white rounded font-semibold transition"
                      >
                        تحديد كمقروء
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notification.id)}
                      className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded font-semibold transition"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {notifications.length > 0 && (
              <div className="text-center mt-8">
                <button
                  onClick={handleDeleteAll}
                  className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition"
                >
                  حذف جميع الإشعارات
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">لا توجد إشعارات</p>
            <p className="text-gray-400 mt-2">ستظهر الإشعارات هنا عند حدوث أي نشاط</p>
          </div>
        )}
      </div>
    </div>
  )
}
