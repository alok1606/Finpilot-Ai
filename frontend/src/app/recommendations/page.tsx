'use client'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import HealthScore from '@/components/ui/HealthScore'
import { recommendationsApi } from '@/lib/api'
import { formatCurrency } from '@/lib/utils'
import { Lightbulb, TrendingDown, AlertCircle, Info } from 'lucide-react'

type Priority = 'high' | 'medium' | 'info'

const priorityStyles: Record<Priority, { border: string; iconBg: string; iconText: string; badge: string; badgeText: string; dot: string; label: string }> = {
  high: {
    border: 'hover:border-red-500/30',
    iconBg: 'bg-red-500/10',
    iconText: 'text-red-400',
    badge: 'bg-red-500/10 border border-red-500/20',
    badgeText: 'text-red-400',
    dot: 'bg-red-400',
    label: 'High Priority',
  },
  medium: {
    border: 'hover:border-yellow-500/30',
    iconBg: 'bg-yellow-500/10',
    iconText: 'text-yellow-400',
    badge: 'bg-yellow-500/10 border border-yellow-500/20',
    badgeText: 'text-yellow-400',
    dot: 'bg-yellow-400',
    label: 'Medium',
  },
  info: {
    border: 'hover:border-sky-500/30',
    iconBg: 'bg-sky-500/10',
    iconText: 'text-sky-400',
    badge: 'bg-sky-500/10 border border-sky-500/20',
    badgeText: 'text-sky-400',
    dot: 'bg-sky-400',
    label: 'Tip',
  },
}

const PriorityIcon = ({ priority }: { priority: Priority }) => {
  if (priority === 'high') return <AlertCircle className="w-5 h-5" />
  if (priority === 'medium') return <TrendingDown className="w-5 h-5" />
  return <Info className="w-5 h-5" />
}

export default function RecommendationsPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    recommendationsApi.get()
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    )
  }

  const recs = data?.recommendations || []
  const health = data?.health_score
  const totalSavings = recs.reduce((s: number, r: any) => s + (r.potential_savings || 0), 0)

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Smart Insights</h1>
        <p className="text-slate-400 text-sm mt-1">Personalized recommendations based on your spending</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          {health && <HealthScore score={health.score} grade={health.grade} message={health.message} />}
        </div>
        <div className="card p-5 flex flex-col justify-center">
          <p className="text-sm text-slate-400 mb-2">Potential Monthly Savings</p>
          <p className="text-3xl font-bold text-emerald-400">{formatCurrency(totalSavings)}</p>
          <p className="text-xs text-slate-500 mt-1">By following all recommendations</p>
        </div>
      </div>

      <div className="space-y-3">
        {recs.map((rec: any, i: number) => {
          const p = (rec.priority as Priority) in priorityStyles ? (rec.priority as Priority) : 'info'
          const s = priorityStyles[p]
          return (
            <div key={i} className={`card p-5 transition-all ${s.border}`}>
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl shrink-0 ${s.iconBg} ${s.iconText}`}>
                  <PriorityIcon priority={p} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold text-white">{rec.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {rec.potential_savings > 0 && (
                        <span className="text-xs text-emerald-400 font-medium whitespace-nowrap">
                          Save {formatCurrency(rec.potential_savings)}/mo
                        </span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${s.badge} ${s.badgeText}`}>
                        {s.label}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{rec.description}</p>
                  {rec.category && rec.category !== 'General' && (
                    <span className="mt-2 inline-block text-xs text-slate-500">Category: {rec.category}</span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
        {recs.length === 0 && (
          <div className="card p-12 text-center">
            <Lightbulb className="w-10 h-10 mx-auto mb-3 text-slate-600" />
            <p className="text-slate-400">Upload transactions to get personalized recommendations.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
