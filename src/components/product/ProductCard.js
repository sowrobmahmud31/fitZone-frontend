'use client'
// ========================================
// components/product/ProductCard.js
// ========================================

import Link from 'next/link'
import { FiShoppingCart } from 'react-icons/fi'
import useStore from '@/store/useStore'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const addToCart = useStore(state => state.addToCart)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    toast.success(`${product.name} cart এ যোগ হয়েছে!`)
  }

  return (
    <Link href={`/products/${product._id}`} className="card group hover:border-primary transition-all duration-300 block">
      {/* Image */}
      <div className="aspect-square bg-black overflow-hidden relative">
        <img
          src={product.images?.[0] || `https://via.placeholder.com/300x300/111111/39FF14?text=${product.name}`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Stock badge */}
        {product.stock < 10 && product.stock > 0 && (
          <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs px-2 py-1 font-bold">
            LOW STOCK
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 font-bold">
            OUT OF STOCK
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-muted text-xs uppercase tracking-widest mb-1">{product.brand}</p>
        <h3 className="font-heading text-xl leading-tight mb-2 group-hover:text-primary transition-colors">
          {product.name.toUpperCase()}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <p className="text-primary font-heading text-xl">৳{product.price.toLocaleString()}</p>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-primary text-black p-2 hover:bg-opacity-80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </Link>
  )
}
