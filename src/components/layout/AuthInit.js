'use client'
// ========================================
// components/layout/AuthInit.js
// Page load হলে localStorage থেকে
// user data load করে
// ========================================

import { useEffect } from 'react'
import useStore from '@/store/useStore'

export default function AuthInit() {
  const initAuth = useStore(state => state.initAuth)

  useEffect(() => {
    initAuth()
  }, [])

  return null
}
