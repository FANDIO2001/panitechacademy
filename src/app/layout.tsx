import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { QueryProvider } from '@/providers/query-provider'
import { SessionProvider } from '@/providers/session-provider'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { getCategoriesAction } from '@/features/home/actions/get-categories'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PaniTech Academy',
  description: 'Plateforme d\'apprentissage en ligne',
  other: {
    'font-awesome': 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Charger les catégories pour le menu
  let categories: any[] = []
  try {
    const categoriesResult = await getCategoriesAction()
    if (categoriesResult.success && categoriesResult.data) {
      // La structure peut être data.data.categories (double imbrication) ou data.categories
      let categoriesData: any[] = []
      if (categoriesResult.data.data && categoriesResult.data.data.categories) {
        categoriesData = categoriesResult.data.data.categories
      } else if (categoriesResult.data.categories) {
        categoriesData = categoriesResult.data.categories
      }
      
      if (categoriesData && Array.isArray(categoriesData)) {
        categories = categoriesData.map((cat: any) => {
          // Récupérer fontAwesomeClass depuis différentes sources possibles
          const fontAwesomeClass = 
            cat.fontAwesomeClass || 
            cat.font_awesome_class || 
            (cat as any).fontAwesomeClass ||
            'fas fa-folder'
          
          // Debug: vérifier que fontAwesomeClass est bien récupéré
          if (process.env.NODE_ENV === 'development') {
            console.log(`Category ${cat.name}: fontAwesomeClass = ${fontAwesomeClass}`)
          }
          
          return {
            id: cat.id,
            name: cat.name || '',
            slug: cat.slug || cat.name?.toLowerCase().replace(/\s+/g, '-') || '',
            fontAwesomeClass: fontAwesomeClass,
            subCategories: (cat.subCategories || []).map((sub: any) => ({
              id: sub.id,
              name: sub.name || '',
              slug: sub.slug || sub.name?.toLowerCase().replace(/\s+/g, '-') || '',
            })),
          }
        })
      }
    }
  } catch (error) {
    console.error('Erreur lors du chargement des catégories:', error)
    // Continuer avec un tableau vide si erreur
  }

  return (
    <html lang="fr">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`${inter.className} gray-bg`}>
        <SessionProvider>
          <QueryProvider>
            <Header categories={categories} />
            <main>{children}</main>
            <Footer />
          </QueryProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
