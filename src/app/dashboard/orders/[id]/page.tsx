'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { apiClient } from '@/lib/api'
import Link from 'next/link'

export default function OrderDetailsPage() {
  const params = useParams()
  const orderId = params.id as string
  const [order, setOrder] = useState<any>(null)
  const [tracking, setTracking] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    payment_method: 'bank_transfer',
    payment_stage: 'deposit',
    reference_number: '',
    notes: '',
  })
  const [showPaymentForm, setShowPaymentForm] = useState(false)

  useEffect(() => {
    fetchOrderDetails()
    fetchTracking()
  }, [orderId])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/orders/${orderId}`)
      if (response.data?.data) {
        setOrder(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch order details:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTracking = async () => {
    try {
      const response = await apiClient.get(`/orders/${orderId}/tracking`)
      if (response.data?.data) {
        setTracking(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch tracking:', error)
    }
  }

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await apiClient.post('/payments', {
        order_id: orderId,
        ...paymentForm,
      })
      setPaymentForm({
        amount: '',
        payment_method: 'bank_transfer',
        payment_stage: 'deposit',
        reference_number: '',
        notes: '',
      })
      setShowPaymentForm(false)
      fetchOrderDetails()
    } catch (error) {
      console.error('Failed to add payment:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">الطلب غير موجود</p>
          <Link href="/dashboard/orders" className="text-golden-500 hover:text-golden-600 font-semibold">
            العودة إلى الطلبات
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-navy-900">{order.order_number}</h1>
            <p className="text-gray-600 mt-2">
              {new Date(order.created_at).toLocaleDateString('ar-SA')}
            </p>
          </div>
          <Link href="/dashboard/orders" className="text-golden-500 hover:text-golden-600 font-semibold">
            ← العودة
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Car Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-4">معلومات السيارة</h2>
              <div className="flex gap-6">
                {order.car?.documents?.[0]?.file_path && (
                  <img
                    src={order.car.documents[0].file_path}
                    alt={`${order.car.brand} ${order.car.model}`}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">
                    {order.car?.brand} {order.car?.model}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">السنة</p>
                      <p className="font-semibold">{order.car?.year}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">اللون</p>
                      <p className="font-semibold">{order.car?.color}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">نوع الوقود</p>
                      <p className="font-semibold">{order.car?.fuel_type}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">ناقل الحركة</p>
                      <p className="font-semibold">{order.car?.transmission}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Status Timeline */}
            {tracking && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-navy-900 mb-6">حالة الطلب</h2>
                <div className="space-y-4">
                  {tracking.timeline.map((step: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                            step.completed ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          {step.completed ? '✓' : index + 1}
                        </div>
                        {index < tracking.timeline.length - 1 && (
                          <div
                            className={`w-1 h-12 ${
                              step.completed ? 'bg-green-500' : 'bg-gray-300'
                            }`}
                          ></div>
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="font-semibold text-navy-900">{step.label}</p>
                        {step.date && (
                          <p className="text-sm text-gray-600">
                            {new Date(step.date).toLocaleDateString('ar-SA')}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payments */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-navy-900">المدفوعات</h2>
                <button
                  onClick={() => setShowPaymentForm(!showPaymentForm)}
                  className="px-4 py-2 bg-golden-500 hover:bg-golden-600 text-white rounded-lg font-semibold transition"
                >
                  إضافة دفعة
                </button>
              </div>

              {showPaymentForm && (
                <form onSubmit={handleAddPayment} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        المبلغ
                      </label>
                      <input
                        type="number"
                        value={paymentForm.amount}
                        onChange={(e) =>
                          setPaymentForm({ ...paymentForm, amount: e.target.value })
                        }
                        placeholder="0.00"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        طريقة الدفع
                      </label>
                      <select
                        value={paymentForm.payment_method}
                        onChange={(e) =>
                          setPaymentForm({ ...paymentForm, payment_method: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none"
                      >
                        <option value="bank_transfer">تحويل بنكي</option>
                        <option value="cash">نقداً</option>
                        <option value="check">شيك</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم المرجع
                    </label>
                    <input
                      type="text"
                      value={paymentForm.reference_number}
                      onChange={(e) =>
                        setPaymentForm({ ...paymentForm, reference_number: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none mb-4"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-golden-500 hover:bg-golden-600 text-white rounded-lg font-semibold transition"
                    >
                      إرسال الدفعة
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPaymentForm(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                      إلغاء
                    </button>
                  </div>
                </form>
              )}

              {order.payments && order.payments.length > 0 ? (
                <div className="space-y-3">
                  {order.payments.map((payment: any) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-navy-900">{payment.payment_number}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(payment.created_at).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-golden-500">
                          {payment.amount?.toLocaleString()} ريال
                        </p>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded ${
                            payment.status === 'verified'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {payment.status === 'verified' ? 'مؤكد' : 'قيد الانتظار'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">لم تتم أي دفعات حتى الآن</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-6">ملخص الطلب</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">السعر الأساسي</span>
                  <span className="font-semibold">{order.subtotal?.toLocaleString()} ريال</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الضريبة</span>
                  <span className="font-semibold">{order.tax_amount?.toLocaleString()} ريال</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الشحن</span>
                  <span className="font-semibold">
                    {order.shipping_cost?.toLocaleString()} ريال
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الخصم</span>
                  <span className="font-semibold">
                    -{order.discount_amount?.toLocaleString()} ريال
                  </span>
                </div>
                <div className="border-t pt-4 flex justify-between">
                  <span className="font-bold text-navy-900">الإجمالي</span>
                  <span className="text-2xl font-bold text-golden-500">
                    {order.total_amount?.toLocaleString()} ريال
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Status */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-4">حالة الدفع</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">المبلغ المدفوع</p>
                  <p className="text-2xl font-bold text-green-500">
                    {(order.total_amount - order.remaining_amount)?.toLocaleString()} ريال
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">المبلغ المتبقي</p>
                  <p className="text-2xl font-bold text-red-500">
                    {order.remaining_amount?.toLocaleString()} ريال
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-golden-500 h-2 rounded-full transition-all"
                    style={{
                      width: `${((order.total_amount - order.remaining_amount) / order.total_amount) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-4">معلومات التسليم</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">المدينة</p>
                  <p className="font-semibold">{order.delivery_city}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">العنوان</p>
                  <p className="font-semibold text-sm">{order.delivery_address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
