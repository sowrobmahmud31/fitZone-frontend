'use client'
// ========================================
// app/products/[id]/page.js — Product Detail
// ========================================

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getProductAPI } from '@/services/api'
import useStore from '@/store/useStore'
import toast from 'react-hot-toast'

export default function ProductDetailPage() {
  const { id }        = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty]         = useState(1)
  const addToCart = useStore(state => state.addToCart)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProductAPI(id)
        setProduct(res.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    toast.success(`${qty}x ${product.name} cart এ যোগ হয়েছে!`)
  }

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="text-muted animate-pulse font-heading text-2xl">LOADING...</p>
    </div>
  )

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="font-heading text-4xl">PRODUCT NOT FOUND</p>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-square bg-card border border-border">
          <img
            src={product.images?.[0] || `https://via.placeholder.com/600x600/111111/39FF14?text=${product.name}`}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <p className="text-primary uppercase tracking-widest text-sm mb-2">{product.brand}</p>
          <h1 className="text-5xl font-heading mb-4">{product.name.toUpperCase()}</h1>
          <p className="text-4xl font-heading neon-text mb-6">৳{product.price.toLocaleString()}</p>

          {/* Specs */}
          <div className="card p-4 mb-6">
            <h3 className="font-heading text-lg mb-3 border-b border-border pb-2">SPECIFICATIONS</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {product.category && (
                <><p className="text-muted">Category</p><p>{product.category}</p></>
              )}
              {product.weight && (
                <><p className="text-muted">Weight</p><p>{product.weight} kg</p></>
              )}
              {product.material && (
                <><p className="text-muted">Material</p><p>{product.material}</p></>
              )}
              <p className="text-muted">Stock</p>
              <p className={product.stock > 0 ? 'text-primary' : 'text-red-500'}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
              </p>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <p className="text-muted text-sm mb-6">{product.description}</p>
          )}

          {/* Quantity + Cart */}
          {product.stock > 0 && (
            <div className="flex gap-4 items-center">
              <div className="flex items-center border border-border">
                <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-4 py-3 hover:text-primary text-xl">−</button>
                <span className="px-6 py-3 font-heading text-xl">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q+1))} className="px-4 py-3 hover:text-primary text-xl">+</button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1 py-3">
                ADD TO CART
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
