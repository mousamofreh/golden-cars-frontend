'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { apiClient } from '@/lib/api'
import Link from 'next/link'

export default function CarDetailsPage() {
  const params = useParams()
  const carId = params.id as string
  const [car, setCar] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    fetchCarDetails()
    checkFavorite()
  }, [carId])

  const fetchCarDetails = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/showroom/cars/${carId}`)
      if (response.data?.data) {
        setCar(response.data.data)
      }
    } catch (error) {
      console.error('Failed to fetch car details:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkFavorite = async () => {
    try {
      const response = await apiClient.get(`/favorites/${carId}/check`)
      if (response.data?.data) {
        setIsFavorite(response.data.data.is_favorite)
      }
    } catch (error) {
      console.error('Failed to check favorite:', error)
    }
  }

  const handleToggleFavorite = async () => {
    try {
      if (isFavorite) {
        await apiClient.delete(`/favorites/${carId}`)
      } else {
        await apiClient.post('/favorites', { car_id: carId })
      }
      setIsFavorite(!isFavorite)
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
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

  if (!car) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">السيارة غير موجودة</p>
          <Link href="/cars" className="text-golden-500 hover:text-golden-600 font-semibold">
            العودة إلى المعرض
          </Link>
        </div>
      </div>
    )
  }

  const images = car.documents?.filter((doc: any) => doc.type === 'image') || []
  const mainImage = images[selectedImage]?.file_path || '/placeholder-car.jpg'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-navy-900">
            {car.brand} {car.model}
          </h1>
          <Link href="/cars" className="text-golden-500 hover:text-golden-600 font-semibold">
            ← العودة
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images Section */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
              <div className="relative h-96 bg-gray-200">
                <img
                  src={mainImage}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handleToggleFavorite}
                  className={`absolute top-4 right-4 p-3 rounded-full transition text-2xl ${
                    isFavorite ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  ❤️
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((image: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                        selectedImage === index ? 'border-golden-500' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={image.file_path}
                        alt={`صورة ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications */}
            <div className="bg-white rounded-lg shadow p-6 mt-6">
              <h2 className="text-2xl font-bold text-navy-900 mb-6">المواصفات</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <SpecItem label="الماركة" value={car.brand} />
                <SpecItem label="الموديل" value={car.model} />
                <SpecItem label="السنة" value={car.year} />
                <SpecItem label="اللون" value={car.color} />
                <SpecItem label="نوع الوقود" value={car.fuel_type} />
                <SpecItem label="ناقل الحركة" value={car.transmission} />
                <SpecItem label="نوع الدفع" value={car.drive_type} />
                <SpecItem label="حجم المحرك" value={`${car.engine_size} cc`} />
                <SpecItem label="عدد المقاعد" value={car.seats} />
                <SpecItem label="نوع الهيكل" value={car.body_type} />
                <SpecItem label="العداد" value={`${car.mileage?.toLocaleString()} كم`} />
                <SpecItem label="الحالة" value={car.condition} />
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="bg-white rounded-lg shadow p-6 mt-6">
                <h2 className="text-2xl font-bold text-navy-900 mb-4">الوصف</h2>
                <p className="text-gray-700 leading-relaxed">{car.description}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Price Card */}
            <div className="bg-white rounded-lg shadow p-6 mb-6 sticky top-24">
              <p className="text-sm text-gray-600 mb-2">السعر</p>
              <p className="text-4xl font-bold text-golden-500 mb-6">
                {car.price?.toLocaleString()} ريال
              </p>

              <button className="w-full bg-golden-500 hover:bg-golden-600 text-white py-3 rounded-lg font-bold transition mb-3">
                طلب شراء
              </button>

              <button className="w-full border-2 border-golden-500 text-golden-500 hover:bg-golden-50 py-3 rounded-lg font-bold transition">
                حساب التكاليف
              </button>
            </div>

            {/* VIN Card */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="font-bold text-navy-900 mb-3">رقم الهيكل (VIN)</h3>
              <p className="text-sm text-gray-600 break-all font-mono bg-gray-50 p-3 rounded">
                {car.vin}
              </p>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-navy-900 mb-4">تواصل معنا</h3>
              <div className="space-y-3">
                <a
                  href="tel:+967778407480"
                  className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
                >
                  <span className="text-xl">📞</span>
                  <span className="text-sm font-semibold">+967 778 407 480</span>
                </a>
                <a
                  href="https://wa.me/967778407480"
                  className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition"
                >
                  <span className="text-xl">💬</span>
                  <span className="text-sm font-semibold">WhatsApp</span>
                </a>
                <a
                  href="mailto:info@golden.local"
                  className="flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                >
                  <span className="text-xl">📧</span>
                  <span className="text-sm font-semibold">البريد الإلكتروني</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SpecItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border-b border-gray-200 pb-4">
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="font-semibold text-navy-900">{value}</p>
    </div>
  )
}
