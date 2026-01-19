'use client'

// Header - Respecte le design original

import Link from 'next/link'
import { CategoriesMenu } from './categories-menu'
import { NavbarTop } from './navbar-top'

interface HeaderProps {
  categories?: Array<{
    id: number
    name: string
    slug: string
    fontAwesomeClass?: string | null
    subCategories: Array<{
      id: number
      name: string
      slug: string
    }>
  }>
}

export function Header({ categories = [] }: HeaderProps) {
  return (
    <section className="menu-area bg-white">
      {/* Barre de navigation principale (logo, recherche, login/sign up, icônes) */}
      <NavbarTop />

      {/* Navigation des catégories - Dans la section menu-area mais en dehors du container-xl */}
      <nav className="nav-top">
        <ul className="menu-neo" style={{ marginBottom: '0px' }}>
          {/* Catégories chargées depuis la base de données */}
          <CategoriesMenu categories={categories} />
          
          {/* Liens statiques */}
          <li className="no-children">
            <Link href="/ebooks">
              <span className="icon">
                <i className="fas fa-book"></i>
              </span>
              <span>Ebooks</span>
            </Link>
          </li>
          <li className="no-children">
            <Link href="/course-bundles">
              <span className="icon">
                <i className="fas fa-database"></i>
              </span>
              <span>Course Bundles</span>
            </Link>
          </li>
          <li className="no-children">
            <Link href="/bootcamps">
              <span className="icon">
              <i className="fas fa-unlink"></i>
              </span>
              <span>Bootcamps</span>
            </Link>
          </li>
        </ul>
      </nav>
    </section>
  )
}
