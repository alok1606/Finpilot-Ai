'use client'
import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useAuth } from '@/lib/auth-context'
import { toast } from 'sonner'
import { User, Shield, Bell, Palette, ChevronRight } from 'lucide-react'

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const [notifications, setNotifications] = useState(true)
  const [anomalyAlerts, setAnomalyAlerts] = useState(true)

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account and preferences</p>
      </div>

      <div className="max-w-2xl space-y-4">
        {/* Profile */}
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-5">
            <User className="w-4 h-4 text-sky-400" />
            <h2 className="font-semibold">Profile</h2>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-xl font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white">{user?.name}</p>
              <p className="text-sm text-slate-400">{user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Full Name</label>
              <input defaultValue={user?.name} className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-500 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Email</label>
              <input defaultValue={user?.email} disabled className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-3 py-2 text-sm text-slate-500 cursor-not-allowed" />
            </div>
          </div>
          <button onClick={() => toast.success('Profile updated')} className="mt-4 bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Save Changes
          </button>
        </div>

        {/* Notifications */}
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-5">
            <Bell className="w-4 h-4 text-sky-400" />
            <h2 className="font-semibold">Notifications</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Monthly Reports', desc: 'Get AI-generated monthly finance reports', state: notifications, setState: setNotifications },
              { label: 'Anomaly Alerts', desc: 'Alert when suspicious transactions are detected', state: anomalyAlerts, setState: setAnomalyAlerts },
            ].map(({ label, desc, state, setState }) => (
              <div key={label} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
                <button
                  onClick={() => setState(!state)}
                  className={`w-10 h-5.5 rounded-full relative transition-colors ${state ? 'bg-sky-500' : 'bg-slate-700'}`}
                  style={{ height: '22px', width: '40px' }}
                >
                  <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${state ? 'translate-x-5' : 'translate-x-0.5'}`} style={{ left: '2px' }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-5">
            <Shield className="w-4 h-4 text-sky-400" />
            <h2 className="font-semibold">Security</h2>
          </div>
          <div className="space-y-3">
            {['Change Password', 'Two-Factor Authentication', 'Active Sessions'].map(item => (
              <button key={item} className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors text-sm text-slate-300 hover:text-white">
                {item}
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Danger */}
        <div className="card p-5 border-red-500/20">
          <h2 className="font-semibold text-red-400 mb-4">Danger Zone</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Sign out of all devices</p>
              <p className="text-xs text-slate-500">You will be logged out everywhere</p>
            </div>
            <button onClick={logout} className="text-sm text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50 px-4 py-2 rounded-lg transition-all">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
