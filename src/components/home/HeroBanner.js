'use client'
// ========================================
// components/home/HeroBanner.js
// ========================================

import Link from 'next/link'

export default function HeroBanner() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark to-transparent z-0" />
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(https://via.placeholder.com/1920x1080/111111/39FF14?text=GYM)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#39FF14 1px, transparent 1px), linear-gradient(90deg, #39FF14 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-2xl fade-in-up">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4 font-body">
            Premium Fitness Equipment
          </p>
          <h1 className="text-6xl md:text-8xl font-heading leading-none mb-6">
            TRAIN <br />
            <span className="neon-text">HARDER.</span> <br />
            LIFT <span className="neon-text">MORE.</span>
          </h1>
          <p className="text-muted text-lg mb-8 font-body">
            Professional gym equipment for serious athletes. Build your dream home gym with FitZone.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/products" className="btn-primary text-lg py-4 px-8">
              Shop Now
            </Link>
            <Link href="/products?category=Machines" className="btn-outline text-lg py-4 px-8">
              View Machines
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-black bg-opacity-50 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-3 gap-4 text-center">
          {[
            { number: '500+', label: 'Products' },
            { number: '10K+', label: 'Customers' },
            { number: '100%', label: 'Authentic' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-heading neon-text">{stat.number}</p>
              <p className="text-muted text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
