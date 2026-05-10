// ========================================
// components/layout/Footer.js
// ========================================

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-heading neon-text mb-4">FITZONE</h3>
          <p className="text-muted text-sm">Premium fitness equipment & gym gear for serious athletes.</p>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-4">QUICK LINKS</h4>
          <div className="flex flex-col gap-2 text-muted text-sm">
            <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
            <Link href="/cart" className="hover:text-primary transition-colors">Cart</Link>
            <Link href="/dashboard" className="hover:text-primary transition-colors">My Orders</Link>
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-4">CONTACT</h4>
          <div className="text-muted text-sm flex flex-col gap-2">
            <p>Dhaka, Bangladesh</p>
            <p>fitzone@gmail.com</p>
            <p>+880 1234 567890</p>
          </div>
        </div>
      </div>
      <div className="border-t border-border text-center py-4 text-muted text-xs">
        © 2024 FitZone. All rights reserved.
      </div>
    </footer>
  )
}
