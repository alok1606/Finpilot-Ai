'use client'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StatCard from '@/components/ui/StatCard'
import HealthScore from '@/components/ui/HealthScore'
import { analyticsApi, recommendationsApi } from '@/lib/api'
import { formatCurrency, CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/utils'
import { useAuth } from '@/lib/auth-context'
import { DollarSign, CreditCard, TrendingUp, Tag, Lightbulb, AlertCircle } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

export default function DashboardPage() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState<any>(null)
  const [recs, setRecs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([analyticsApi.get(), recommendationsApi.get()])
      .then(([a, r]) => { setAnalytics(a.data); setRecs(r.data.recommendations || []) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </DashboardLayout>
  )

  const health = analytics?.health_score
  const catData = analytics?.category_distribution || []
  const monthlyData = analytics?.monthly_trend || []

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-slate-400 text-sm mt-1">Here's your financial overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Spent" value={formatCurrency(analytics?.total_spent || 0)} icon={<DollarSign className="w-4 h-4" />} subtitle="All time" />
        <StatCard title="Transactions" value={analytics?.transaction_count || 0} icon={<CreditCard className="w-4 h-4" />} subtitle="Uploaded" />
        <StatCard title="Avg Transaction" value={formatCurrency(analytics?.avg_transaction || 0)} icon={<TrendingUp className="w-4 h-4" />} />
        <StatCard title="Top Category" value={analytics?.top_category || '—'} icon={<Tag className="w-4 h-4" />} subtitle="Highest spend" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 card p-5">
          <p className="text-sm font-medium text-slate-400 mb-4">Monthly Spending Trend</p>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }}
                  formatter={(v: number) => [formatCurrency(v), 'Spent']}
                />
                <Bar dataKey="total" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
              <div className="text-center">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                No data. Upload transactions to see trends.
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {health && <HealthScore score={health.score} grade={health.grade} message={health.message} />}
          <div className="card p-5">
            <p className="text-sm font-medium text-slate-400 mb-3">AI Insights</p>
            <div className="space-y-2">
              {analytics?.insights?.length > 0 ? analytics.insights.map((ins: string, i: number) => (
                <div key={i} className="flex gap-2 text-xs text-slate-300">
                  <span className="text-sky-400 mt-0.5">•</span> {ins}
                </div>
              )) : <p className="text-xs text-slate-500">Upload transactions to get insights.</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <p className="text-sm font-medium text-slate-400 mb-4">Category Distribution</p>
          {catData.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={catData} dataKey="total" nameKey="category" cx="50%" cy="50%" outerRadius={70} strokeWidth={0}>
                    {catData.map((entry: any) => (
                      <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#6b7280'} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {catData.slice(0, 6).map((cat: any) => (
                  <div key={cat.category} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span>{CATEGORY_ICONS[cat.category] || '📦'}</span>
                      <span className="text-slate-300">{cat.category}</span>
                    </div>
                    <span className="text-slate-400">{cat.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : <p className="text-sm text-slate-500 py-12 text-center">No data available</p>}
        </div>

        <div className="card p-5">
          <p className="text-sm font-medium text-slate-400 mb-4">
            <Lightbulb className="w-4 h-4 inline mr-2 text-yellow-400" />
            Top Recommendations
          </p>
          <div className="space-y-3">
            {recs.slice(0, 3).map((rec: any, i: number) => (
              <div key={i} className="flex gap-3 p-3 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e]">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${rec.priority === 'high' ? 'bg-red-400' : rec.priority === 'medium' ? 'bg-yellow-400' : 'bg-sky-400'}`} />
                <div>
                  <p className="text-xs font-medium text-white">{rec.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{rec.description}</p>
                </div>
              </div>
            ))}
            {recs.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">Upload transactions to get recommendations.</p>}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
