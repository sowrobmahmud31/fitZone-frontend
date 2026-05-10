'use client'
// ========================================
// app/admin/page.js — Admin Dashboard
// Products, Orders, Users management
// ========================================

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useStore from '@/store/useStore'
import {
  getAllOrdersAPI, getAllUsersAPI,
  getProductsAPI, createProductAPI,
  deleteProductAPI, updateOrderAPI
} from '@/services/api'
import toast from 'react-hot-toast'

export default function AdminPage() {
  const router = useRouter()
  const user   = useStore(state => state.user)

  const [tab, setTab]           = useState('overview')
  const [products, setProducts] = useState([])
  const [orders, setOrders]     = useState([])
  const [users, setUsers]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '', brand: '', category: 'Dumbbells',
    price: '', weight: '', stock: '', description: ''
  })

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/')
      return
    }
    fetchAll()
  }, [user])

  const fetchAll = async () => {
    try {
      const [p, o, u] = await Promise.all([
        getProductsAPI(), getAllOrdersAPI(), getAllUsersAPI()
      ])
      setProducts(p.data)
      setOrders(o.data)
      setUsers(u.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      await createProductAPI(newProduct)
      toast.success('Product যোগ হয়েছে!')
      setShowForm(false)
      setNewProduct({ name: '', brand: '', category: 'Dumbbells', price: '', weight: '', stock: '', description: '' })
      fetchAll()
    } catch (err) {
      toast.error('Product যোগ করা যায়নি!')
    }
  }

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete করবে?')) return
    try {
      await deleteProductAPI(id)
      toast.success('Deleted!')
      fetchAll()
    } catch (err) {
      toast.error('Delete হয়নি!')
    }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateOrderAPI(id, { status })
      toast.success('Status updated!')
      fetchAll()
    } catch (err) {
      toast.error('Update হয়নি!')
    }
  }

  const lowStock = products.filter(p => p.stock < 10)

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <p className="font-heading text-3xl text-muted animate-pulse">LOADING ADMIN...</p>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary uppercase tracking-widest text-xs mb-2">Admin Panel</p>
          <h1 className="text-5xl font-heading">DASHBOARD</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border mb-8 overflow-x-auto">
        {['overview', 'products', 'orders', 'users'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`font-heading text-lg pb-3 uppercase tracking-widest whitespace-nowrap transition-colors ${
              tab === t ? 'text-primary border-b-2 border-primary' : 'text-muted hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Products', value: products.length },
              { label: 'Total Orders',   value: orders.length },
              { label: 'Total Users',    value: users.length },
              { label: 'Low Stock',      value: lowStock.length, alert: true },
            ].map(stat => (
              <div key={stat.label} className={`card p-6 ${stat.alert && stat.value > 0 ? 'border-yellow-500' : ''}`}>
                <p className="text-muted text-xs uppercase tracking-widest mb-2">{stat.label}</p>
                <p className={`font-heading text-4xl ${stat.alert && stat.value > 0 ? 'text-yellow-500' : 'neon-text'}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Low Stock Alert */}
          {lowStock.length > 0 && (
            <div className="card p-6 border-yellow-500">
              <h3 className="font-heading text-xl text-yellow-500 mb-4">⚠️ LOW STOCK ALERTS</h3>
              <div className="flex flex-col gap-2">
                {lowStock.map(p => (
                  <div key={p._id} className="flex justify-between text-sm">
                    <span>{p.name}</span>
                    <span className="text-yellow-500 font-heading">{p.stock} left</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Products Tab */}
      {tab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted">{products.length} products</p>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary py-2 px-6">
              {showForm ? 'Cancel' : '+ Add Product'}
            </button>
          </div>

          {/* Add Product Form */}
          {showForm && (
            <div className="card p-6 mb-6 neon-border">
              <h3 className="font-heading text-2xl mb-6">ADD NEW PRODUCT</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Product Name</label>
                  <input value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="input" placeholder="20kg Dumbbell" required />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Brand</label>
                  <input value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand: e.target.value})} className="input" placeholder="Nike" required />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Category</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="input">
                    <option>Dumbbells</option>
                    <option>Machines</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Price (৳)</label>
                  <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="input" placeholder="2500" required />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Weight (kg)</label>
                  <input type="number" value={newProduct.weight} onChange={e => setNewProduct({...newProduct, weight: e.target.value})} className="input" placeholder="20" />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Stock</label>
                  <input type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} className="input" placeholder="50" required />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs text-muted uppercase tracking-widest block mb-2">Description</label>
                  <textarea value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="input h-24 resize-none" placeholder="Product description..." />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary py-3 px-8">ADD PRODUCT</button>
                </div>
              </form>
            </div>
          )}

          {/* Products Table */}
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr className="text-muted uppercase tracking-widest text-xs">
                  <th className="text-left p-4">Product</th>
                  <th className="text-left p-4">Category</th>
                  <th className="text-left p-4">Price</th>
                  <th className="text-left p-4">Stock</th>
                  <th className="text-left p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id} className="border-b border-border hover:bg-black transition-colors">
                    <td className="p-4">
                      <p className="font-heading">{p.name}</p>
                      <p className="text-muted text-xs">{p.brand}</p>
                    </td>
                    <td className="p-4 text-muted">{p.category}</td>
                    <td className="p-4 text-primary font-heading">৳{p.price.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`font-heading ${p.stock < 10 ? 'text-yellow-500' : 'text-white'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => handleDeleteProduct(p._id)} className="text-red-500 hover:text-red-400 text-xs uppercase tracking-widest">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr className="text-muted uppercase tracking-widest text-xs">
                <th className="text-left p-4">Order ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Total</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="border-b border-border hover:bg-black transition-colors">
                  <td className="p-4 font-heading text-xs">{order._id.slice(-8).toUpperCase()}</td>
                  <td className="p-4">
                    <p>{order.userId?.name}</p>
                    <p className="text-muted text-xs">{order.userId?.email}</p>
                  </td>
                  <td className="p-4 text-primary font-heading">৳{order.totalPrice.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`uppercase tracking-widest text-xs font-heading ${
                      order.status === 'delivered' ? 'text-primary' :
                      order.status === 'cancelled' ? 'text-red-500' : 'text-yellow-500'
                    }`}>{order.status}</span>
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={e => handleStatusUpdate(order._id, e.target.value)}
                      className="bg-black border border-border text-white text-xs px-2 py-1 focus:outline-none focus:border-primary"
                    >
                      {['pending','processing','shipped','delivered','cancelled'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users Tab */}
      {tab === 'users' && (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr className="text-muted uppercase tracking-widest text-xs">
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id} className="border-b border-border hover:bg-black transition-colors">
                  <td className="p-4 font-heading">{u.name}</td>
                  <td className="p-4 text-muted">{u.email}</td>
                  <td className="p-4">
                    <span className={`uppercase tracking-widest text-xs font-heading ${u.role === 'admin' ? 'text-primary' : 'text-muted'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-muted text-xs">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
