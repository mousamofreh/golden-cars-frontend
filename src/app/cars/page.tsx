'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import Link from 'next/link'
import Image from 'next/image'

export default function CarsShowroom() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: '',
    brand: '',
    year_from: '',
    year_to: '',
    price_from: '',
    price_to: '',
    fuel_type: '',
    transmission: '',
    drive_type: '',
    sort_by: 'created_at',
    sort_order: 'desc',
  })

  const [filterOptions, setFilterOptions] = useState({
    brands: [],
    years: [],
    priceRange: { min: 0, max: 0 },
    fuelTypes: [],
    transmissions: [],
    driveTypes: [],
  })

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchFilterOptions()
  }, [])

  useEffect(() => {
    fetchCars()
  }, [filters, currentPage])

  const fetchFilterOptions = async () => {
    try {
      const [brands, years, priceRange, fuelTypes, transmissions, driveTypes] = await Promise.all([
        apiClient.get('/showroom/filters/brands'),
        apiClient.get('/showroom/filters/years'),
        apiClient.get('/showroom/filters/price-range'),
        apiClient.get('/showroom/filters/fuel-types'),
        apiClient.get('/showroom/filters/transmissions'),
        apiClient.get('/showroom/filters/drive-types'),
      ])

      setFilterOptions({
        brands: brands.data?.data || [],
        years: years.data?.data || [],
        priceRange: priceRange.data?.data || { min: 0, max: 0 },
        fuelTypes: fuelTypes.data?.data || [],
        transmissions: transmissions.data?.data || [],
        driveTypes: driveTypes.data?.data || [],
      })
    } catch (error) {
      console.error('Failed to fetch filter options:', error)
    }
  }

  const fetchCars = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: currentPage.toString(),
        per_page: '12',
        ...Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== '')),
      })

      const response = await apiClient.get(`/showroom/cars?${params}`)
      if (response.data?.data) {
        setCars(response.data.data.data || [])
        setTotalPages(response.data.data.last_page || 1)
      }
    } catch (error) {
      console.error('Failed to fetch cars:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setFilters({
      search: '',
      brand: '',
      year_from: '',
      year_to: '',
      price_from: '',
      price_to: '',
      fuel_type: '',
      transmission: '',
      drive_type: '',
      sort_by: 'created_at',
      sort_order: 'desc',
    })
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-golden-500 to-golden-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">معرض السيارات</h1>
          <p className="text-golden-100">اختر سيارتك المفضلة من مجموعتنا الواسعة</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-navy-900">الفلاتر</h2>
                <button
                  onClick={handleResetFilters}
                  className="text-sm text-golden-500 hover:text-golden-600 font-semibold"
                >
                  إعادة تعيين
                </button>
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">البحث</label>
                  <input
                    type="text"
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    placeholder="ابحث عن سيارة..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  />
                </div>

                {/* Brand */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الماركة</label>
                  <select
                    value={filters.brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  >
                    <option value="">الكل</option>
                    {filterOptions.brands.map((brand: string) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">السنة</label>
                  <div className="flex gap-2">
                    <select
                      value={filters.year_from}
                      onChange={(e) => handleFilterChange('year_from', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                    >
                      <option value="">من</option>
                      {filterOptions.years.map((year: number) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                    <select
                      value={filters.year_to}
                      onChange={(e) => handleFilterChange('year_to', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                    >
                      <option value="">إلى</option>
                      {filterOptions.years.map((year: number) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">السعر</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={filters.price_from}
                      onChange={(e) => handleFilterChange('price_from', e.target.value)}
                      placeholder="من"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                    />
                    <input
                      type="number"
                      value={filters.price_to}
                      onChange={(e) => handleFilterChange('price_to', e.target.value)}
                      placeholder="إلى"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">نوع الوقود</label>
                  <select
                    value={filters.fuel_type}
                    onChange={(e) => handleFilterChange('fuel_type', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  >
                    <option value="">الكل</option>
                    {filterOptions.fuelTypes.map((type: string) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Transmission */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ناقل الحركة</label>
                  <select
                    value={filters.transmission}
                    onChange={(e) => handleFilterChange('transmission', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  >
                    <option value="">الكل</option>
                    {filterOptions.transmissions.map((type: string) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Drive Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">نوع الدفع</label>
                  <select
                    value={filters.drive_type}
                    onChange={(e) => handleFilterChange('drive_type', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  >
                    <option value="">الكل</option>
                    {filterOptions.driveTypes.map((type: string) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ترتيب</label>
                  <select
                    value={filters.sort_by}
                    onChange={(e) => handleFilterChange('sort_by', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none text-sm"
                  >
                    <option value="created_at">الأحدث</option>
                    <option value="price">السعر (الأقل أولاً)</option>
                    <option value="year">السنة (الأحدث أولاً)</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Cars Grid */}
          <main className="lg:col-span-3">
            {loading ? (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden-500"></div>
                  <p className="mt-4 text-gray-600">جاري التحميل...</p>
                </div>
              </div>
            ) : cars.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {cars.map((car: any) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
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
                <p className="text-gray-500 text-lg">لا توجد سيارات متطابقة مع معايير البحث</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

function CarCard({ car }: { car: any }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const image = car.documents?.[0]?.file_path || '/placeholder-car.jpg'

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden group">
        <img
          src={image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`absolute top-3 right-3 p-2 rounded-full transition ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          ❤️
        </button>
        <div className="absolute top-3 left-3 bg-golden-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {car.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-navy-900 mb-2">
          {car.brand} {car.model}
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
          <div>
            <p className="text-xs text-gray-500">الوقود</p>
            <p className="font-semibold">{car.fuel_type}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">الجير</p>
            <p className="font-semibold">{car.transmission}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">العداد</p>
            <p className="font-semibold">{car.mileage?.toLocaleString()} كم</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">اللون</p>
            <p className="font-semibold">{car.color}</p>
          </div>
        </div>

        <div className="border-t pt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">السعر</p>
            <p className="text-2xl font-bold text-golden-500">
              {car.price?.toLocaleString()} ريال
            </p>
          </div>
          <Link
            href={`/cars/${car.id}`}
            className="px-4 py-2 bg-golden-500 hover:bg-golden-600 text-white rounded-lg font-semibold transition"
          >
            عرض
          </Link>
        </div>
      </div>
    </div>
  )
}
