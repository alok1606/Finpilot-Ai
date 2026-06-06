'use client'
import { useState, useRef, useEffect } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { aiApi } from '@/lib/api'
import { Brain, Send, Loader2, User, Zap } from 'lucide-react'

interface Message { role: 'user' | 'assistant'; content: string; time: Date }

const SUGGESTIONS = [
  'Why did I spend more this month?',
  'How can I save ₹5,000 per month?',
  'Which category is growing fastest?',
  'Give me a monthly budget plan.',
  'What are my biggest unnecessary expenses?',
  'How is my financial health?',
]

export default function AdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I\'m FinPilot AI, your personal financial advisor. I have access to your transaction data and can help you understand your spending, save money, and plan your finances. What would you like to know?', time: new Date() }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async (msg?: string) => {
    const text = msg || input.trim()
    if (!text || loading) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: text, time: new Date() }])
    setLoading(true)
    try {
      const res = await aiApi.chat(text)
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.response, time: new Date() }])
    } catch (err: any) {
      const errMsg = err.response?.data?.detail || 'Failed to get response. Please ensure GEMINI_API_KEY is configured.'
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ ${errMsg}`, time: new Date() }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">AI Financial Advisor</h1>
        <p className="text-slate-400 text-sm mt-1">Powered by Gemini AI with your financial context</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-200px)]">
        <div className="hidden lg:block card p-4 overflow-y-auto">
          <p className="text-xs font-medium text-slate-400 mb-3">Quick Questions</p>
          <div className="space-y-2">
            {SUGGESTIONS.map(s => (
              <button
                key={s}
                onClick={() => send(s)}
                disabled={loading}
                className="w-full text-left text-xs text-slate-300 p-2.5 rounded-lg hover:bg-white/5 hover:text-white transition-colors border border-transparent hover:border-white/10 leading-relaxed"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 card flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-[#1e1e2e]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium">FinPilot AI</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <p className="text-xs text-slate-400">Online · Gemini Powered</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-gradient-to-br from-sky-500 to-indigo-600' : 'bg-slate-700'}`}>
                  {msg.role === 'assistant' ? <Zap className="w-3.5 h-3.5 text-white" /> : <User className="w-3.5 h-3.5 text-white" />}
                </div>
                <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant' ? 'bg-[#111118] border border-[#1e1e2e] text-slate-200' : 'bg-sky-500 text-white'}`}>
                    {msg.content}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 px-1">
                    {msg.time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-[#111118] border border-[#1e1e2e] px-4 py-3 rounded-2xl">
                  <div className="flex gap-1 items-center h-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-4 border-t border-[#1e1e2e]">
            <form onSubmit={e => { e.preventDefault(); send() }} className="flex gap-3">
              <input
                value={input} onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything about your finances..."
                className="flex-1 bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
              />
              <button
                type="submit" disabled={!input.trim() || loading}
                className="bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-white p-3 rounded-xl transition-colors"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
