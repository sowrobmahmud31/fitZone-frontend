// ========================================
// app/layout.js
// পুরো app এর main layout
// Navbar ও Footer সব page এ থাকবে
// ========================================

import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'
import AuthInit from '@/components/layout/AuthInit'

export const metadata = {
  title: 'FitZone — Premium Fitness Equipment',
  description: 'Best gym equipment & fitness gear in Bangladesh',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthInit />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111',
              color: '#fff',
              border: '1px solid #39FF14',
            },
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
