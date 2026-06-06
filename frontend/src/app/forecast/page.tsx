'use client'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { forecastApi } from '@/lib/api'
import { formatCurrency } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, Brain, Activity } from 'lucide-react'

export default function ForecastPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    forecastApi.get().then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>

  const forecasts = data?.forecasts || []
  const metrics = data?.metrics || {}

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Expense Forecast</h1>
        <p className="text-slate-400 text-sm mt-1">ML-powered predictions for future spending</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4 lg:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-sky-400" />
            <p className="text-xs text-slate-400">Best Model</p>
          </div>
          <p className="text-sm font-semibold text-white">{metrics.best_model || '—'}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-400 mb-2">MAE</p>
          <p className="text-lg font-bold text-white">{formatCurrency(metrics.mae || 0)}</p>
          <p className="text-xs text-slate-500">Mean Absolute Error</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-400 mb-2">RMSE</p>
          <p className="text-lg font-bold text-white">{formatCurrency(metrics.rmse || 0)}</p>
          <p className="text-xs text-slate-500">Root Mean Square Error</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-400 mb-2">R² Score</p>
          <p className="text-lg font-bold text-white">{metrics.r2 || '—'}</p>
          <p className="text-xs text-slate-500">Model Accuracy</p>
        </div>
      </div>

      <div className="card p-5 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-4 h-4 text-sky-400" />
          <p className="text-sm font-medium text-slate-300">3-Month Forecast</p>
        </div>
        {forecasts.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={forecasts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }}
                formatter={(v: number) => [formatCurrency(v), 'Predicted']}
              />
              <Bar dataKey="predicted_amount" radius={[6, 6, 0, 0]}>
                {forecasts.map((_: any, i: number) => (
                  <Cell key={i} fill={i === 0 ? '#0ea5e9' : i === 1 ? '#6366f1' : '#8b5cf6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
            <div className="text-center">
              <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
              Upload transactions to generate forecasts
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {forecasts.map((f: any, i: number) => (
          <div key={i} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-slate-400">{f.month}</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">{f.model}</span>
            </div>
            <p className="text-2xl font-bold text-white">{formatCurrency(f.predicted_amount)}</p>
            <p className="text-xs text-slate-500 mt-1">Predicted spending</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
