'use client'
import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { anomaliesApi } from '@/lib/api'
import { formatCurrency, formatDate } from '@/lib/utils'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react'

export default function AnomaliesPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    anomaliesApi.get().then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>

  const anomalies = data?.anomalies || []
  const suspicious = anomalies.filter((a: any) => a.is_anomaly)
  const chartData = anomalies.map((a: any, i: number) => ({ x: i, y: a.amount, score: a.anomaly_score, anomaly: a.is_anomaly }))

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Anomaly Detection</h1>
        <p className="text-slate-400 text-sm mt-1">Isolation Forest algorithm identifies suspicious transactions</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-500/10"><AlertTriangle className="w-5 h-5 text-red-400" /></div>
          <div><p className="text-sm text-slate-400">Suspicious</p><p className="text-2xl font-bold text-red-400">{data?.total_suspicious || 0}</p></div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10"><CheckCircle className="w-5 h-5 text-emerald-400" /></div>
          <div><p className="text-sm text-slate-400">Normal</p><p className="text-2xl font-bold text-emerald-400">{data?.total_normal || 0}</p></div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-sky-500/10"><ShieldAlert className="w-5 h-5 text-sky-400" /></div>
          <div><p className="text-sm text-slate-400">Total Scanned</p><p className="text-2xl font-bold text-white">{anomalies.length}</p></div>
        </div>
      </div>

      <div className="card p-5 mb-6">
        <p className="text-sm font-medium text-slate-400 mb-4">Transaction Anomaly Scatter Plot</p>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
              <XAxis dataKey="x" type="number" tick={{ fill: '#64748b', fontSize: 11 }} name="Index" />
              <YAxis dataKey="y" type="number" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `₹${(v/1000).toFixed(1)}k`} name="Amount" />
              <Tooltip
                contentStyle={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: 8 }}
                formatter={(v: any, name: string) => [name === 'y' ? formatCurrency(v) : v, name === 'y' ? 'Amount' : 'Score']}
              />
              <Scatter data={chartData} name="Transactions">
                {chartData.map((d: any, i: number) => (
                  <Cell key={i} fill={d.anomaly ? '#ef4444' : '#0ea5e9'} fillOpacity={0.8} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-48 text-slate-500 text-sm">Upload transactions to detect anomalies</div>
        )}
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-sky-500" /><span className="text-xs text-slate-400">Normal</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><span className="text-xs text-slate-400">Suspicious</span></div>
        </div>
      </div>

      {suspicious.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <p className="text-sm font-medium text-slate-300">Suspicious Transactions</p>
          </div>
          <div className="space-y-2">
            {suspicious.map((t: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                <div>
                  <p className="text-sm font-medium text-white">{t.description}</p>
                  <p className="text-xs text-slate-500">{t.date?.slice(0, 10)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-400">{formatCurrency(t.amount)}</p>
                  <p className="text-xs text-slate-500">Score: {(t.anomaly_score * 100).toFixed(0)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
