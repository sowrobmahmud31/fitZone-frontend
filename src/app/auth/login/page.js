'use client'
// ========================================
// app/auth/login/page.js
// ========================================

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loginAPI } from '@/services/api'
import useStore from '@/store/useStore'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router  = useRouter()
  const setAuth = useStore(state => state.setAuth)
  const [form, setForm]       = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await loginAPI(form)
      setAuth(res.data.user, res.data.token)
      toast.success('Login সফল!')
      // Admin হলে admin page, নয়তো home
      if (res.data.user.role === 'admin') {
        router.push('/admin')
      } else {
        router.push('/')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-heading neon-text">FITZONE</h1>
          <p className="text-muted mt-2">Login to your account</p>
        </div>

        <div className="card p-8">
          <h2 className="text-3xl font-heading mb-8">LOGIN</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted block mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted block mb-2">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 mt-4 text-lg">
              {loading ? 'Loading...' : 'LOGIN'}
            </button>
          </form>

          <p className="text-center text-muted text-sm mt-6">
            Account নেই?{' '}
            <Link href="/auth/register" className="text-primary hover:underline">
              Register করো
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
