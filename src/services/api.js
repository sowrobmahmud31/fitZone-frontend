// ========================================
// services/api.js
// সব API call এখান থেকে হবে
// Backend: http://localhost:8000
// ========================================

import axios from 'axios'

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})

// প্রতিটা request এ token automatically যোগ হবে
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

// ─── Auth APIs ───────────────────────────
export const registerAPI = (data) => API.post('/api/auth/register', data)
export const loginAPI    = (data) => API.post('/api/auth/login', data)

// ─── Product APIs ────────────────────────
export const getProductsAPI   = (params) => API.get('/api/products', { params })
export const getProductAPI    = (id)     => API.get(`/api/products/${id}`)
export const createProductAPI = (data)   => API.post('/api/products', data)
export const updateProductAPI = (id, data) => API.put(`/api/products/${id}`, data)
export const deleteProductAPI = (id)     => API.delete(`/api/products/${id}`)

// ─── Order APIs ──────────────────────────
export const createOrderAPI  = (data) => API.post('/api/orders', data)
export const getMyOrdersAPI  = ()     => API.get('/api/orders/user')
export const getAllOrdersAPI  = ()     => API.get('/api/orders')
export const updateOrderAPI  = (id, data) => API.put(`/api/orders/${id}`, data)

// ─── User APIs ───────────────────────────
export const getAllUsersAPI    = ()     => API.get('/api/users')
export const updateWishlistAPI = (data) => API.put('/api/users/wishlist', data)

export default API
