// ========================================
// components/home/BundleOffers.js
// ========================================

import Link from 'next/link'

export default function BundleOffers() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20 border-t border-border">
      <div className="mb-10">
        <p className="text-primary uppercase tracking-widest text-xs mb-2">Save More</p>
        <h2 className="text-5xl font-heading">BUNDLE OFFERS</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Bundle 1 */}
        <div className="card p-8 neon-border relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-primary text-black text-xs font-bold px-2 py-1">
            SAVE 20%
          </div>
          <h3 className="text-4xl font-heading mb-2">STARTER PACK</h3>
          <p className="text-muted text-sm mb-6">Dumbbells + Gloves + Belt — Perfect for beginners</p>
          <Link href="/products" className="btn-primary inline-block">Shop Bundle</Link>
        </div>

        {/* Bundle 2 */}
        <div className="card p-8 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-white text-black text-xs font-bold px-2 py-1">
            SAVE 30%
          </div>
          <h3 className="text-4xl font-heading mb-2">PRO PACK</h3>
          <p className="text-muted text-sm mb-6">Full gym setup — Machines + Accessories bundle</p>
          <Link href="/products" className="btn-outline inline-block">Shop Bundle</Link>
        </div>
      </div>
    </section>
  )
}
