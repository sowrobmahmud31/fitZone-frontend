'use client'
// ========================================
// app/dashboard/page.js — User Dashboard
// Order history + Wishlist
// ========================================

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useStore from '@/store/useStore'
import { getMyOrdersAPI } from '@/services/api'

const statusColor = {
  pending:    'text-yellow-500',
  processing: 'text-blue-400',
  shipped:    'text-purple-400',
  delivered:  'text-primary',
  cancelled:  'text-red-500',
}

export default function DashboardPage() {
  const router = useRouter()
  const user   = useStore(state => state.user)
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab]         = useState('orders')

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return }
    fetchOrders()
  }, [user])

  const fetchOrders = async () => {
    try {
      const res = await getMyOrdersAPI()
      setOrders(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary uppercase tracking-widest text-xs mb-2">Welcome back</p>
          <h1 className="text-5xl font-heading">{user?.name?.toUpperCase()}</h1>
        </div>
        <p className="text-muted text-sm">{user?.email}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border mb-8">
        {['orders', 'wishlist'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`font-heading text-lg pb-3 uppercase tracking-widest transition-colors ${
              tab === t ? 'text-primary border-b-2 border-primary' : 'text-muted hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div>
          {loading ? (
            <div className="flex flex-col gap-4">
              {[1,2,3].map(i => <div key={i} className="card h-24 animate-pulse" />)}
            </div>
          ) : orders.length > 0 ? (
            <div className="flex flex-col gap-4">
              {orders.map(order => (
                <div key={order._id} className="card p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-muted text-xs uppercase tracking-widest">Order ID</p>
                      <p className="font-heading text-sm">{order._id.slice(-8).toUpperCase()}</p>
                    </div>
                    <span className={`font-heading uppercase tracking-widest text-sm ${statusColor[order.status]}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-t border-border pt-4">
                    <p className="text-muted text-sm">{order.items.length} items</p>
                    <p className="font-heading text-xl neon-text">৳{order.totalPrice.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted">
              <p className="font-heading text-4xl mb-4">NO ORDERS YET</p>
              <p className="text-sm">এখনো কোনো order দাওনি</p>
            </div>
          )}
        </div>
      )}

      {/* Wishlist Tab */}
      {tab === 'wishlist' && (
        <div className="text-center py-20 text-muted">
          <p className="font-heading text-4xl mb-4">WISHLIST EMPTY</p>
          <p className="text-sm">Product page থেকে wishlist এ যোগ করো</p>
        </div>
      )}
    </div>
  )
}
