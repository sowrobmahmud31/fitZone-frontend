'use client'
// ========================================
// components/home/FeaturedProducts.js
// Backend থেকে products এনে দেখাবে
// ========================================

import { useEffect, useState } from 'react'
import { getProductsAPI } from '@/services/api'
import ProductCard from '@/components/product/ProductCard'

export default function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProductsAPI()
        setProducts(res.data.slice(0, 4)) // প্রথম ৪টা দেখাবো
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 py-20 border-t border-border">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary uppercase tracking-widest text-xs mb-2">Hand Picked</p>
          <h2 className="text-5xl font-heading">FEATURED PRODUCTS</h2>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="card h-64 animate-pulse bg-card" />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-muted">
          <p className="text-xl font-heading">কোনো product নেই</p>
          <p className="text-sm mt-2">Admin থেকে product যোগ করুন</p>
        </div>
      )}
    </section>
  )
}
