'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    if (res.ok) {
      toast.success('Καλώς ήρθατε!')
      router.push('/admin')
    } else {
      toast.error('Λάθος κωδικός')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-scalino-black flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl text-scalino-white mb-2">Scalino</h1>
          <p className="text-gray-500 text-sm">Πάνελ Διαχείρισης</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center justify-center w-14 h-14 bg-scalino-gold rounded-2xl mx-auto mb-6">
            <Lock className="w-6 h-6 text-scalino-black" />
          </div>

          <h2 className="text-center font-semibold text-xl mb-6">Είσοδος</h2>

          <div className="relative mb-6">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Κωδικός πρόσβασης"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm outline-none focus:ring-2 focus:ring-scalino-gold/50 focus:border-scalino-gold"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-scalino-black text-white py-3 rounded-xl font-medium hover:bg-scalino-gold hover:text-scalino-black transition-all disabled:opacity-40"
          >
            {loading ? 'Σύνδεση...' : 'Σύνδεση'}
          </button>
        </form>

        <p className="text-center text-gray-600 text-xs mt-6">
          Scalino © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}
