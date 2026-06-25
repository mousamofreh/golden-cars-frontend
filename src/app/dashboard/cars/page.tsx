'use client'

import { useState } from 'react'

export default function CarsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBrand, setFilterBrand] = useState('all')
  const [filterYear, setFilterYear] = useState('all')

  // Mock data - سيتم استبداله بـ API call
  const cars = [
    {
      id: 1,
      name: 'Toyota Camry 2024',
      brand: 'Toyota',
      year: 2024,
      price: '85,000',
      image: '🚗',
      status: 'متاح',
      mileage: '0',
    },
    {
      id: 2,
      name: 'Honda Civic 2023',
      brand: 'Honda',
      year: 2023,
      price: '65,000',
      image: '🚗',
      status: 'مباع',
      mileage: '15,000',
    },
    {
      id: 3,
      name: 'BMW X5 2024',
      brand: 'BMW',
      year: 2024,
      price: '150,000',
      image: '🚙',
      status: 'متاح',
      mileage: '500',
    },
  ]

  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBrand = filterBrand === 'all' || car.brand === filterBrand
    const matchesYear = filterYear === 'all' || car.year.toString() === filterYear

    return matchesSearch && matchesBrand && matchesYear
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy-900">السيارات</h1>
        <button className="bg-golden-500 hover:bg-golden-600 text-white px-6 py-2 rounded-lg font-semibold transition">
          + إضافة سيارة
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">البحث</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن سيارة..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none"
            />
          </div>

          {/* Brand Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الماركة</label>
            <select
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none"
            >
              <option value="all">الكل</option>
              <option value="Toyota">تويوتا</option>
              <option value="Honda">هوندا</option>
              <option value="BMW">بي إم دبليو</option>
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">السنة</label>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-500 outline-none"
            >
              <option value="all">الكل</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>

          {/* Reset Button */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('')
                setFilterBrand('all')
                setFilterYear('all')
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold transition"
            >
              إعادة تعيين
            </button>
          </div>
        </div>
      </div>

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              {/* Car Image */}
              <div className="bg-gradient-to-br from-navy-100 to-navy-50 h-40 flex items-center justify-center text-6xl">
                {car.image}
              </div>

              {/* Car Info */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-navy-900 mb-2">{car.name}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">الماركة:</span>
                    <span className="font-semibold text-navy-900">{car.brand}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">السنة:</span>
                    <span className="font-semibold text-navy-900">{car.year}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">المسافة:</span>
                    <span className="font-semibold text-navy-900">{car.mileage} كم</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-2">
                    <span className="text-gray-600">السعر:</span>
                    <span className="text-lg font-bold text-golden-600">{car.price} ريال</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      car.status === 'متاح'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {car.status}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-golden-500 hover:bg-golden-600 text-white py-2 rounded-lg font-semibold transition">
                    عرض التفاصيل
                  </button>
                  <button className="flex-1 border border-golden-500 text-golden-600 hover:bg-golden-50 py-2 rounded-lg font-semibold transition">
                    تعديل
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">لا توجد سيارات تطابق معايير البحث</p>
          </div>
        )}
      </div>
    </div>
  )
}
