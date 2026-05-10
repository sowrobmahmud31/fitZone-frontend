'use client'
// ========================================
// components/layout/Navbar.js
// ========================================

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi'
import useStore from '@/store/useStore'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout, cart } = useStore()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="border-b border-border sticky top-0 z-50 bg-dark">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-3xl font-heading neon-text">
          FIT<span className="text-white">ZONE</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
            Products
          </Link>
          <Link href="/products?category=Dumbbells" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
            Dumbbells
          </Link>
          <Link href="/products?category=Machines" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
            Machines
          </Link>
          <Link href="/products?category=Accessories" className="text-sm uppercase tracking-widest hover:text-primary transition-colors">
            Accessories
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link href="/cart" className="relative">
            <FiShoppingCart className="text-xl hover:text-primary transition-colors" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-black text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="text-sm uppercase tracking-widest hover:text-primary transition-colors"
              >
                {user.name}
              </Link>
              <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/auth/login" className="btn-primary text-sm py-2 px-4">
              Login
            </Link>
          )}

          {/* Mobile Menu */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 flex flex-col gap-4">
          <Link href="/products" className="text-sm uppercase tracking-widest hover:text-primary">Products</Link>
          <Link href="/products?category=Dumbbells" className="text-sm uppercase tracking-widest hover:text-primary">Dumbbells</Link>
          <Link href="/products?category=Machines" className="text-sm uppercase tracking-widest hover:text-primary">Machines</Link>
          <Link href="/products?category=Accessories" className="text-sm uppercase tracking-widest hover:text-primary">Accessories</Link>
        </div>
      )}
    </nav>
  )
}
