'use client'
// ========================================
// app/checkout/page.js — Checkout Page
// ========================================

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import useStore from '@/store/useStore'
import { createOrderAPI } from '@/services/api'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, getTotal, clearCart, user } = useStore()
  const [loading, setLoading] = useState(false)
  const [address, setAddress] = useState({
    street: '', city: '', country: 'Bangladesh'
  })

  if (cart.length === 0) {
    if (typeof window !== 'undefined') router.push('/cart')
    return null
  }

  const handleOrder = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('আগে Login করো!')
      router.push('/auth/login')
      return
    }

    setLoading(true)
    try {
      await createOrderAPI({
        items: cart.map(item => ({ productId: item._id, quantity: item.quantity })),
        shippingAddress: address,
      })
      clearCart()
      toast.success('Order দেওয়া হয়েছে! 🎉')
      router.push('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-heading mb-10">CHECKOUT</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Form */}
        <div className="card p-6">
          <h2 className="font-heading text-2xl mb-6">SHIPPING ADDRESS</h2>
          <form onSubmit={handleOrder} className="flex flex-col gap-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted block mb-2">Street Address</label>
              <input
                type="text"
                value={address.street}
                onChange={e => setAddress({ ...address, street: e.target.value })}
                className="input"
                placeholder="Mirpur 10, Road 5"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted block mb-2">City</label>
              <input
                type="text"
                value={address.city}
                onChange={e => setAddress({ ...address, city: e.target.value })}
                className="input"
                placeholder="Dhaka"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted block mb-2">Country</label>
              <input
                type="text"
                value={address.country}
                onChange={e => setAddress({ ...address, country: e.target.value })}
                className="input"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 mt-4 text-lg">
              {loading ? 'Placing Order...' : 'PLACE ORDER'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="card p-6">
          <h2 className="font-heading text-2xl mb-6">ORDER SUMMARY</h2>
          <div className="flex flex-col gap-3 mb-6">
            {cart.map(item => (
              <div key={item._id} className="flex justify-between text-sm border-b border-border pb-3">
                <div>
                  <p className="font-heading">{item.name.toUpperCase()}</p>
                  <p className="text-muted text-xs">Qty: {item.quantity}</p>
                </div>
                <p className="text-primary font-heading">৳{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-heading text-2xl pt-2">
            <span>TOTAL</span>
            <span className="neon-text">৳{getTotal().toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
