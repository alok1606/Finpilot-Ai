'use client'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { analyticsApi } from '@/lib/api'
import { formatCurrency, CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/utils'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsApi.get().then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>

  const catData = data?.category_distribution || []
  const monthlyData = data?.monthly_trend || []

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Detailed breakdown of your spending</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-400 mb-4">Monthly Spending Area Chart</p>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }} formatter={(v: number) => [formatCurrency(v), 'Spent']} />
              <Area type="monotone" dataKey="total" stroke="#0ea5e9" fill="url(#colorSpend)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <p className="text-sm font-medium text-slate-400 mb-4">Category Breakdown</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={catData} dataKey="total" cx="50%" cy="50%" outerRadius={80} innerRadius={40} strokeWidth={0}>
                  {catData.map((e: any) => <Cell key={e.category} fill={CATEGORY_COLORS[e.category] || '#6b7280'} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {catData.map((cat: any) => (
                <div key={cat.category} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: CATEGORY_COLORS[cat.category] || '#6b7280' }} />
                  <span className="text-xs text-slate-300 flex-1">{CATEGORY_ICONS[cat.category]} {cat.category}</span>
                  <span className="text-xs text-slate-400">{cat.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-5 mb-4">
        <p className="text-sm font-medium text-slate-400 mb-4">Category Spending Bars</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={catData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="category" tick={{ fill: '#94a3b8', fontSize: 12 }} width={110} />
            <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }} formatter={(v: number) => [formatCurrency(v), 'Total']} />
            <Bar dataKey="total" radius={[0, 4, 4, 0]}>
              {catData.map((e: any) => <Cell key={e.category} fill={CATEGORY_COLORS[e.category] || '#6b7280'} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {catData.map((cat: any) => (
          <div key={cat.category} className="card p-4">
            <div className="text-2xl mb-2">{CATEGORY_ICONS[cat.category] || '📦'}</div>
            <p className="text-xs text-slate-400">{cat.category}</p>
            <p className="text-base font-bold text-white mt-0.5">{formatCurrency(cat.total)}</p>
            <p className="text-xs text-slate-500">{cat.percentage}% of total</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
