// ========================================
// app/page.js — Home Page
// ========================================

import HeroBanner from '@/components/home/HeroBanner'
import Categories from '@/components/home/Categories'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import BundleOffers from '@/components/home/BundleOffers'

export default function HomePage() {
  return (
    <div>
      <HeroBanner />
      <Categories />
      <FeaturedProducts />
      <BundleOffers />
    </div>
  )
}
