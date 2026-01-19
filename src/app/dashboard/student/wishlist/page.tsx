// Page Wishlist - Dashboard Étudiant

import { Metadata } from 'next'
import { getWishlistAction } from '@/features/student/actions/get-wishlist'
import { WishlistClient } from '@/features/student/components/wishlist-client'

export const metadata: Metadata = {
  title: 'Ma Liste de Souhaits | Dashboard Étudiant',
  description: 'Vos cours favoris',
}

export default async function WishlistPage() {
  const wishlistResult = await getWishlistAction()
  const courses = wishlistResult.success ? wishlistResult.data.courses : []

  return <WishlistClient courses={courses} />
}
