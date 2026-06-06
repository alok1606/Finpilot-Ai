import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: ReactNode
  trend?: number
  className?: string
}

export default function StatCard({ title, value, subtitle, icon, trend, className }: StatCardProps) {
  return (
    <div className={cn('card p-5 hover:border-sky-500/30 transition-all duration-200', className)}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-slate-400 font-medium">{title}</p>
        {icon && (
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
            {icon}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      {(subtitle || trend !== undefined) && (
        <div className="flex items-center gap-2">
          {trend !== undefined && (
            <span className={cn('flex items-center gap-1 text-xs font-medium', trend >= 0 ? 'text-red-400' : 'text-emerald-400')}>
              {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(trend).toFixed(1)}%
            </span>
          )}
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      )}
    </div>
  )
}
