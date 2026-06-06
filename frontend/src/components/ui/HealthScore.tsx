interface HealthScoreProps {
  score: number
  grade: string
  message: string
}

const gradeColor = (score: number) => {
  if (score >= 80) return '#10b981'
  if (score >= 65) return '#0ea5e9'
  if (score >= 50) return '#eab308'
  if (score >= 35) return '#f97316'
  return '#ef4444'
}

const gradeTextColor = (score: number) => {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 65) return 'text-sky-400'
  if (score >= 50) return 'text-yellow-400'
  if (score >= 35) return 'text-orange-400'
  return 'text-red-400'
}

export default function HealthScore({ score, grade, message }: HealthScoreProps) {
  const circumference = 2 * Math.PI * 40
  const strokeDash = (score / 100) * circumference
  const color = gradeColor(score)
  const textColor = gradeTextColor(score)

  return (
    <div className="card p-5">
      <p className="text-sm text-slate-400 font-medium mb-4">Financial Health Score</p>
      <div className="flex items-center gap-5">
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#1e1e2e" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="40" fill="none"
              stroke={color}
              strokeWidth="8"
              strokeDasharray={`${strokeDash} ${circumference}`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 1s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-white">{score}</span>
            <span className={`text-sm font-bold ${textColor}`}>{grade}</span>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold mb-1">Grade {grade}</p>
          <p className="text-sm text-slate-400 leading-relaxed">{message}</p>
        </div>
      </div>
    </div>
  )
}
