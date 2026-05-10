'use client'
// ========================================
// app/products/page.js — Product List Page
// Filter + Grid view
// ========================================

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { getProductsAPI } from '@/services/api'
import ProductCard from '@/components/product/ProductCard'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [products, setProducts]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [filters, setFilters]     = useState({
    category: searchParams.get('category') || '',
    brand:    '',
    minPrice: '',
    maxPrice: '',
  })

  useEffect(() => {
    fetchProducts()
  }, [filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.category) params.category = filters.category
      if (filters.brand)    params.brand    = filters.brand
      if (filters.minPrice) params.minPrice = filters.minPrice
      if (filters.maxPrice) params.maxPrice = filters.maxPrice

      const res = await getProductsAPI(params)
      setProducts(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-heading mb-10">ALL PRODUCTS</h1>

      <div className="flex gap-8">
        {/* Filter Sidebar */}
        <aside className="w-64 shrink-0 hidden md:block">
          <div className="card p-6 sticky top-24">
            <h3 className="font-heading text-xl mb-6 border-b border-border pb-4">FILTERS</h3>

            {/* Category */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">Category</p>
              {['', 'Dumbbells', 'Machines', 'Accessories'].map(cat => (
                <label key={cat} className="flex items-center gap-2 mb-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={filters.category === cat}
                    onChange={e => setFilters({ ...filters, category: e.target.value })}
                    className="accent-primary"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">
                    {cat || 'All'}
                  </span>
                </label>
              ))}
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">Price Range</p>
              <input
                type="number"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
                className="input mb-2 text-sm"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
                className="input text-sm"
              />
            </div>

            {/* Reset */}
            <button
              onClick={() => setFilters({ category: '', brand: '', minPrice: '', maxPrice: '' })}
              className="btn-outline w-full text-sm py-2"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="card h-72 animate-pulse" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <p className="text-muted text-sm mb-4">{products.length} products found</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-muted">
              <p className="text-4xl font-heading mb-4">NO PRODUCTS</p>
              <p className="text-sm">এই category তে কোনো product নেই</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
