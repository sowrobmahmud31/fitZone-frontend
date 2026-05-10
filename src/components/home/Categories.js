'use client'
// ========================================
// components/home/Categories.js
// ========================================

import Link from 'next/link'

const categories = [
  { name: 'Dumbbells', icon: '🏋️', desc: 'Free weights for every level', color: 'from-green-900' },
  { name: 'Machines', icon: '⚙️', desc: 'Professional gym machines', color: 'from-zinc-900' },
  { name: 'Accessories', icon: '🥊', desc: 'Belts, gloves & more', color: 'from-neutral-900' },
]

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary uppercase tracking-widest text-xs mb-2">Browse By</p>
          <h2 className="text-5xl font-heading">CATEGORIES</h2>
        </div>
        <Link href="/products" className="text-muted text-sm hover:text-primary transition-colors uppercase tracking-widest">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/products?category=${cat.name}`}
            className={`card p-8 group hover:border-primary transition-all duration-300 bg-gradient-to-br ${cat.color} to-card`}
          >
            <div className="text-5xl mb-4">{cat.icon}</div>
            <h3 className="text-3xl font-heading group-hover:text-primary transition-colors mb-2">
              {cat.name.toUpperCase()}
            </h3>
            <p className="text-muted text-sm">{cat.desc}</p>
            <div className="mt-6 text-primary text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              Shop Now →
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
