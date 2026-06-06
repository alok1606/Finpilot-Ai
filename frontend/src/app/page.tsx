'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Brain, Shield, TrendingUp, Zap, CheckCircle, Star } from 'lucide-react'

const features = [
  { icon: BarChart3, title: 'Smart Analytics', desc: 'Deep insights into spending patterns with beautiful interactive charts.' },
  { icon: Brain, title: 'AI Advisor', desc: 'Chat with your personal AI financial advisor powered by Gemini.' },
  { icon: TrendingUp, title: 'Expense Forecast', desc: 'ML-powered predictions for next month\'s spending using Random Forest & Linear Regression.' },
  { icon: Shield, title: 'Anomaly Detection', desc: 'Isolation Forest algorithm detects suspicious transactions automatically.' },
  { icon: Zap, title: 'Auto Categorization', desc: 'Random Forest classifier automatically sorts transactions into 8 categories.' },
  { icon: CheckCircle, title: 'Smart Recommendations', desc: 'Personalized savings tips based on your actual spending behavior.' },
]

const testimonials = [
  { name: 'Priya Sharma', role: 'Software Engineer', text: 'FinPilot reduced my monthly expenses by 23% in just 2 months. The AI advisor is incredible!', rating: 5 },
  { name: 'Rahul Verma', role: 'Product Manager', text: 'The anomaly detection caught a duplicate charge I would have missed. Saved me ₹4,500!', rating: 5 },
  { name: 'Anjali Mehta', role: 'Data Scientist', text: 'Finally a finance app that uses real ML. The forecasting accuracy is impressive.', rating: 5 },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">FinPilot AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-400 hover:text-white transition-colors px-4 py-2">Sign in</Link>
            <Link href="/register" className="text-sm bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 text-xs font-medium mb-8">
              <Zap className="w-3 h-3" /> Powered by Gemini AI + Scikit-learn
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Your AI-Powered{' '}
              <span className="gradient-text">Financial Copilot</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Analyze spending, predict future expenses, detect anomalies, and receive intelligent financial guidance — all in one place.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/register" className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-7 py-3.5 rounded-xl font-semibold text-base transition-all glow-brand hover:scale-[1.02]">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#features" className="flex items-center gap-2 text-slate-400 hover:text-white px-7 py-3.5 rounded-xl border border-white/10 hover:border-white/20 font-medium text-base transition-all">
                Watch Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[['₹2.4Cr+', 'Transactions Analyzed'], ['94%', 'Categorization Accuracy'], ['3x', 'Average Savings Growth']].map(([val, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold gradient-text">{val}</p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">Everything you need to master your finances</h2>
            <p className="text-slate-400">Built with production-grade ML models and modern AI</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card p-6 hover:border-sky-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center mb-4 group-hover:bg-sky-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Loved by finance-conscious users</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map(({ name, role, text, rating }) => (
              <div key={name} className="card p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array(rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">"{text}"</p>
                <div>
                  <p className="font-medium text-sm">{name}</p>
                  <p className="text-xs text-slate-500">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Start your financial journey today</h2>
          <p className="text-slate-400 mb-8">Upload your first CSV and get AI-powered insights in seconds.</p>
          <Link href="/register" className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all glow-brand">
            Get Started Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-medium">FinPilot AI</span>
          </div>
          <p className="text-xs text-slate-500">© 2026 FinPilot AI. Built for ML/AI Portfolios.</p>
        </div>
      </footer>
    </div>
  )
}
