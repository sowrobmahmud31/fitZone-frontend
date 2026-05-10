// ========================================
// store/useStore.js
// Global State Management (Zustand)
// Auth + Cart এর সব data এখানে থাকে
// ========================================

import { create } from 'zustand'

const useStore = create((set, get) => ({

  // ─── AUTH STATE ──────────────────────
  user: null,
  token: null,

  // Login হলে user ও token save করো
  setAuth: (user, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    set({ user, token })
  },

  // Logout হলে সব মুছো
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ user: null, token: null })
  },

  // Page reload হলে localStorage থেকে আনো
  initAuth: () => {
    const token = localStorage.getItem('token')
    const user  = localStorage.getItem('user')
    if (token && user) {
      set({ token, user: JSON.parse(user) })
    }
  },

  // ─── CART STATE ──────────────────────
  cart: [],

  // Cart এ product যোগ করো
  addToCart: (product) => {
    const cart = get().cart
    const existing = cart.find(item => item._id === product._id)

    if (existing) {
      // আগে থেকে আছে → quantity বাড়াও
      set({
        cart: cart.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      })
    } else {
      // নতুন → যোগ করো
      set({ cart: [...cart, { ...product, quantity: 1 }] })
    }
  },

  // Cart থেকে বাদ দাও
  removeFromCart: (id) => {
    set({ cart: get().cart.filter(item => item._id !== id) })
  },

  // Quantity আপডেট করো
  updateQuantity: (id, quantity) => {
    if (quantity < 1) return
    set({
      cart: get().cart.map(item =>
        item._id === id ? { ...item, quantity } : item
      )
    })
  },

  // Cart খালি করো
  clearCart: () => set({ cart: [] }),

  // মোট দাম হিসাব করো
  getTotal: () => {
    return get().cart.reduce(
      (total, item) => total + item.price * item.quantity, 0
    )
  },
}))

export default useStore
