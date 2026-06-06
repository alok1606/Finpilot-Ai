'use client'
import { useState, useCallback } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { transactionsApi } from '@/lib/api'
import { toast } from 'sonner'
import { Upload, FileText, CheckCircle, X, Download } from 'lucide-react'

const SAMPLE_CSV = `2026-01-01,Swiggy order,450
2026-01-02,Uber ride,250
2026-01-03,Amazon shopping,1200
2026-01-04,Netflix subscription,499
2026-01-05,Electricity bill,1800
2026-01-06,Zomato delivery,380
2026-01-07,Petrol pump,3000
2026-01-08,Udemy course,1299
2026-01-10,Apollo pharmacy,650
2026-01-12,BookMyShow movie,600`

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = (f: File) => {
    if (!f.name.endsWith('.csv')) { toast.error('Only CSV files allowed'); return }
    setFile(f)
    setDone(null)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [])

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    try {
      const res = await transactionsApi.upload(file)
      setDone(res.data.message)
      setFile(null)
      toast.success(res.data.message)
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'sample_transactions.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Upload Transactions</h1>
        <p className="text-slate-400 text-sm mt-1">Import your transaction CSV to get AI-powered insights</p>
      </div>

      <div className="max-w-2xl">
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('csv-input')?.click()}
          className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${dragging ? 'border-sky-500 bg-sky-500/5' : 'border-[#1e1e2e] hover:border-sky-500/50 hover:bg-white/[0.02]'}`}
        >
          <input id="csv-input" type="file" accept=".csv" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          {file ? (
            <div className="flex items-center justify-center gap-3">
              <FileText className="w-8 h-8 text-sky-400" />
              <div className="text-left">
                <p className="font-medium text-white">{file.name}</p>
                <p className="text-sm text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button onClick={e => { e.stopPropagation(); setFile(null) }} className="ml-2 p-1 hover:text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-10 h-10 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-300 font-medium mb-1">Drop your CSV file here</p>
              <p className="text-sm text-slate-500">or click to browse</p>
            </>
          )}
        </div>

        {done && (
          <div className="flex items-center gap-3 mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-sm text-emerald-300">{done}</p>
          </div>
        )}

        <div className="flex gap-3 mt-4">
          <button
            onClick={handleUpload} disabled={!file || uploading}
            className="flex-1 bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-white py-3 rounded-xl font-medium transition-colors"
          >
            {uploading ? 'Uploading & Categorizing...' : 'Upload & Analyze'}
          </button>
          <button onClick={downloadSample} className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[#1e1e2e] hover:border-sky-500/30 text-slate-400 hover:text-white transition-all text-sm">
            <Download className="w-4 h-4" />
            Sample CSV
          </button>
        </div>

        <div className="card p-5 mt-6">
          <p className="text-sm font-medium text-slate-300 mb-3">CSV Format Required</p>
          <div className="font-mono text-xs text-slate-400 bg-[#0a0a0f] rounded-lg p-4 space-y-1">
            <p className="text-slate-500"># date,description,amount</p>
            <p>2026-01-01,Swiggy order,450</p>
            <p>2026-01-02,Uber ride,250</p>
            <p>2026-01-03,Amazon shopping,1200</p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[['date', 'YYYY-MM-DD format'], ['description', 'Transaction name'], ['amount', 'Numeric value (₹)']].map(([col, desc]) => (
              <div key={col} className="bg-[#0a0a0f] rounded-lg p-3">
                <p className="text-xs font-mono text-sky-400 mb-1">{col}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
