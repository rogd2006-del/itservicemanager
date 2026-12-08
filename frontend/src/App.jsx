import { useEffect, useState } from 'react'
import { LayoutDashboard, LogOut, Wrench, Loader2, Menu } from 'lucide-react'
import { api } from './api'

function Login({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErr('')
    if (mode === 'register' && password !== confirm) {
      setErr('Passwords do not match')
      return
    }
    setBusy(true)
    try {
      if (mode === 'register') {
        await api('/auth/register', { method: 'POST', body: { email, password } })
      }
      const data = await api('/auth/login', { method: 'POST', body: { email, password } })
      onLogin(data.email)
    } catch (x) {
      setErr(x.message)
    } finally {
      setBusy(false)
    }
  }

  const cls = 'w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
  const register = mode === 'register'
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Wrench className="text-blue-600 shrink-0" size={22} />
          <div>
            <div className="text-slate-900 font-semibold text-lg leading-tight">easyITsolutions</div>
            <div className="text-xs text-slate-500">IT Service Manager</div>
          </div>
        </div>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">{register ? 'Create account' : 'Sign in'}</h1>
          <p className="text-sm text-slate-500 mt-1">{register ? 'Create a new owner account.' : 'Use your registered account.'}</p>
        </div>
        <input className={cls} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className={cls} type="password" placeholder="Password (8+ characters)" value={password} onChange={e => setPassword(e.target.value)} minLength={register ? 8 : undefined} required />
        {register && <input className={cls} type="password" placeholder="Confirm password" value={confirm} onChange={e => setConfirm(e.target.value)} minLength={8} required />}
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button disabled={busy || !email || !password || (register && !confirm)} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-medium flex justify-center">
          {busy ? <Loader2 className="animate-spin" size={20} /> : register ? 'Create account' : 'Sign in'}
        </button>
        <button type="button" onClick={() => { setMode(register ? 'login' : 'register'); setErr(''); setConfirm('') }} className="w-full text-sm text-blue-600 hover:underline">
          {register ? 'Already have an account? Sign in' : 'New here? Create an account'}
        </button>
      </form>
    </div>
  )
}

const STATS = ['Total customers', 'Devices received', 'Under repair', 'Completed services', 'Pending payments', 'Blacklisted customers']

function Shell({ email, onLogout }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen md:flex">
      <aside className={`${open ? 'block' : 'hidden'} md:block w-full md:w-60 bg-slate-900 text-slate-200 p-4 md:min-h-screen`}>
        <div className="flex items-center gap-2.5 mb-6">
          <Wrench size={20} className="text-blue-400 shrink-0" />
          <div>
            <div className="font-semibold text-white leading-tight">easyITsolutions</div>
            <div className="text-xs text-slate-400">IT Service Manager</div>
          </div>
        </div>
        <nav className="space-y-1">
          <a className="flex items-center gap-2 rounded-lg bg-blue-600 text-white px-3 py-2"><LayoutDashboard size={18} />Dashboard</a>
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-8">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3"><button className="md:hidden" onClick={() => setOpen(!open)}><Menu /></button><h1 className="text-xl font-semibold text-slate-900">Dashboard</h1></div>
          <div className="flex items-center gap-3 text-sm text-slate-600">{email}<button onClick={onLogout} className="flex items-center gap-1 text-blue-600 hover:underline"><LogOut size={16} />Logout</button></div>
        </header>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {STATS.map(s => (<div key={s} className="bg-white rounded-xl border border-slate-200 p-4"><p className="text-sm text-slate-500">{s}</p><p className="text-2xl font-semibold text-slate-900 mt-1">—</p></div>))}
        </div>
        <p className="text-sm text-slate-500 mt-6">Live statistics connect in Phase 2 and 3, once the customer, device, service and payment tables exist.</p>
      </main>
    </div>
  )
}

export default function App() {
  const [email, setEmail] = useState(null); const [ready, setReady] = useState(false)
  useEffect(() => {
    api('/auth/me').then(d => setEmail(d.email)).catch(() => { }).finally(() => setReady(true))
    const h = () => setEmail(null); window.addEventListener('unauthorized', h); return () => window.removeEventListener('unauthorized', h)
  }, [])
  if (!ready) return null
  if (!email) return <Login onLogin={setEmail} />
  return <Shell email={email} onLogout={async () => { await api('/auth/logout', { method: 'POST' }); setEmail(null) }} />
}
