'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function ReportsPage() {
    const { t, i18n } = useTranslation(['common', 'reports']);
    const [dateRange, setDateRange] = useState({
        startDate: new Date(new Date().setDate(new Date().getDate() - 30)),
        endDate: new Date(),
    });
    const [reportType, setReportType] = useState('dashboard');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    const isRTL = i18n.language === 'ar';

    useEffect(() => {
        fetchReport();
    }, [reportType, dateRange]);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
                end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
            });

            const response = await fetch(`/api/v1/reports/${reportType}?${params}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
            });

            const result = await response.json();
            if (result.status === 'success') {
                setData(result.data);
            }
        } catch (error) {
            console.error('Failed to fetch report:', error);
        } finally {
            setLoading(false);
        }
    };

    const exportToPdf = async () => {
        try {
            const response = await fetch('/api/v1/reports/export/pdf', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: reportType,
                    start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
                    end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
                }),
            });

            const result = await response.json();
            if (result.status === 'success') {
                window.open(result.data.download_url, '_blank');
            }
        } catch (error) {
            console.error('Failed to export PDF:', error);
        }
    };

    const exportToExcel = async () => {
        try {
            const response = await fetch('/api/v1/reports/export/excel', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: reportType,
                    start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
                    end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
                }),
            });

            const result = await response.json();
            if (result.status === 'success') {
                window.open(result.data.download_url, '_blank');
            }
        } catch (error) {
            console.error('Failed to export Excel:', error);
        }
    };

    const COLORS = ['#FFC107', '#1A3A52', '#28a745', '#dc3545', '#ffc107'];

    return (
        <div className="min-h-screen bg-gray-50 p-6" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {t('reports:title', 'التقارير والتحليلات')}
                    </h1>
                    <p className="text-gray-600">
                        {t('reports:subtitle', 'عرض شامل لإحصائيات وتقارير الأداء')}
                    </p>
                </div>

                {/* Controls */}
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        {/* Report Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('common:type', 'النوع')}
                            </label>
                            <select
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden focus:border-transparent"
                            >
                                <option value="dashboard">{t('reports:dashboard', 'لوحة التحكم')}</option>
                                <option value="financial">{t('reports:financial', 'التقارير المالية')}</option>
                                <option value="sales">{t('reports:sales', 'تقارير المبيعات')}</option>
                                <option value="shipping">{t('reports:shipping', 'تقارير الشحن')}</option>
                                <option value="auction">{t('reports:auction', 'تقارير المزادات')}</option>
                            </select>
                        </div>

                        {/* Start Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('common:startDate', 'تاريخ البداية')}
                            </label>
                            <input
                                type="date"
                                value={format(dateRange.startDate, 'yyyy-MM-dd')}
                                onChange={(e) => setDateRange({ ...dateRange, startDate: new Date(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden focus:border-transparent"
                            />
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('common:endDate', 'تاريخ النهاية')}
                            </label>
                            <input
                                type="date"
                                value={format(dateRange.endDate, 'yyyy-MM-dd')}
                                onChange={(e) => setDateRange({ ...dateRange, endDate: new Date(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden focus:border-transparent"
                            />
                        </div>

                        {/* Export Buttons */}
                        <div className="flex items-end gap-2">
                            <button
                                onClick={exportToPdf}
                                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                            >
                                {t('common:exportPdf', 'تصدير PDF')}
                            </button>
                            <button
                                onClick={exportToExcel}
                                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                            >
                                {t('common:exportExcel', 'تصدير Excel')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-golden"></div>
                        <p className="mt-4 text-gray-600">{t('common:loading', 'جاري التحميل...')}</p>
                    </div>
                )}

                {/* Dashboard Statistics */}
                {!loading && reportType === 'dashboard' && data && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {/* Total Orders */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">{t('reports:totalOrders', 'إجمالي الطلبات')}</p>
                                    <p className="text-3xl font-bold text-gray-900">{data.total_orders}</p>
                                </div>
                                <div className="bg-blue-100 p-3 rounded-full">
                                    <span className="text-2xl">📦</span>
                                </div>
                            </div>
                        </div>

                        {/* Total Revenue */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">{t('reports:totalRevenue', 'إجمالي الإيرادات')}</p>
                                    <p className="text-3xl font-bold text-gray-900">{data.total_revenue?.toLocaleString()} ر.ي</p>
                                </div>
                                <div className="bg-green-100 p-3 rounded-full">
                                    <span className="text-2xl">💰</span>
                                </div>
                            </div>
                        </div>

                        {/* Total Profit */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">{t('reports:totalProfit', 'إجمالي الأرباح')}</p>
                                    <p className="text-3xl font-bold text-gray-900">{data.total_profit?.toLocaleString()} ر.ي</p>
                                </div>
                                <div className="bg-golden-100 p-3 rounded-full">
                                    <span className="text-2xl">📈</span>
                                </div>
                            </div>
                        </div>

                        {/* Pending Orders */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">{t('reports:pendingOrders', 'الطلبات المعلقة')}</p>
                                    <p className="text-3xl font-bold text-gray-900">{data.pending_orders}</p>
                                </div>
                                <div className="bg-orange-100 p-3 rounded-full">
                                    <span className="text-2xl">⏳</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Charts */}
                {!loading && data && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Line Chart */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                {t('reports:salesTrend', 'اتجاه المبيعات')}
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={data.sales_trend || []}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="revenue" stroke="#FFC107" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Bar Chart */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                {t('reports:ordersByStatus', 'الطلبات حسب الحالة')}
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={Object.entries(data.sales_by_status || {}).map(([status, count]) => ({
                                    status,
                                    count,
                                }))}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="status" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="count" fill="#1A3A52" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Pie Chart */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                {t('reports:paymentStatus', 'حالة المدفوعات')}
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: t('reports:verified', 'موثقة'), value: data.verified_payments || 0 },
                                            { name: t('reports:pending', 'معلقة'), value: data.pending_payments || 0 },
                                            { name: t('reports:rejected', 'مرفوضة'), value: data.rejected_payments || 0 },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, value }) => `${name}: ${value}`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {COLORS.map((color, index) => (
                                            <Cell key={`cell-${index}`} fill={color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
