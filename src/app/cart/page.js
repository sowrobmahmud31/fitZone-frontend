'use client'
// ========================================
// app/cart/page.js — Cart Page
// ========================================

import Link from 'next/link'
import { FiTrash2 } from 'react-icons/fi'
import useStore from '@/store/useStore'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotal } = useStore()

  if (cart.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-6xl font-heading mb-4">CART EMPTY</p>
      <p className="text-muted mb-8">কোনো product নেই cart এ</p>
      <Link href="/products" className="btn-primary">Shop Now</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-heading mb-10">YOUR CART</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 flex flex-col gap-4">
          {cart.map(item => (
            <div key={item._id} className="card p-4 flex gap-4 items-center">
              {/* Image */}
              <img
                src={item.images?.[0] || `https://via.placeholder.com/80x80/111111/39FF14?text=${item.name}`}
                alt={item.name}
                className="w-20 h-20 object-cover bg-black"
              />

              {/* Info */}
              <div className="flex-1">
                <p className="text-xs text-muted uppercase tracking-widest">{item.brand}</p>
                <h3 className="font-heading text-xl">{item.name.toUpperCase()}</h3>
                <p className="text-primary font-heading">৳{item.price.toLocaleString()}</p>
              </div>

              {/* Quantity */}
              <div className="flex items-center border border-border">
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="px-3 py-2 hover:text-primary">−</button>
                <span className="px-4 py-2 font-heading">{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-3 py-2 hover:text-primary">+</button>
              </div>

              {/* Subtotal */}
              <p className="font-heading text-xl w-24 text-right">
                ৳{(item.price * item.quantity).toLocaleString()}
              </p>

              {/* Remove */}
              <button onClick={() => removeFromCart(item._id)} className="text-muted hover:text-red-500 transition-colors">
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-80">
          <div className="card p-6 sticky top-24">
            <h3 className="font-heading text-2xl mb-6 border-b border-border pb-4">ORDER SUMMARY</h3>

            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted">Subtotal</span>
              <span>৳{getTotal().toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted">Shipping</span>
              <span className="text-primary">Free</span>
            </div>
            <div className="flex justify-between font-heading text-2xl mt-4 pt-4 border-t border-border">
              <span>TOTAL</span>
              <span className="neon-text">৳{getTotal().toLocaleString()}</span>
            </div>

            <Link href="/checkout" className="btn-primary w-full text-center block mt-6 py-4 text-lg">
              CHECKOUT
            </Link>
            <Link href="/products" className="btn-outline w-full text-center block mt-3 py-3 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
