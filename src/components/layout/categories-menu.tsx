'use client'

// Composant pour afficher le menu des catégories dans le navbar

import Link from 'next/link'

interface Category {
  id: number
  name: string
  slug: string
  fontAwesomeClass?: string | null
  subCategories: Category[]
}

interface CategoriesMenuProps {
  categories: Category[]
}

export function CategoriesMenu({ categories }: CategoriesMenuProps) {
  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <>
      {categories.map((category) => (
        <li
          key={category.id}
          className={
            category.subCategories && category.subCategories.length > 0
              ? 'has-children'
              : 'no-children'
          }
        >
          <a href="#">
            <span className="icon">
              <i
                className={category.fontAwesomeClass || 'fas fa-folder'}
                aria-hidden="true"
              ></i>
            </span>
            <span>{category.name}</span>
            {category.subCategories && category.subCategories.length > 0 && (
              <span className="has-sub-category">
                <i className="fas fa-angle-down"></i>
              </span>
            )}
          </a>
          {category.subCategories && category.subCategories.length > 0 && (
            <ul className="sub-category">
              <li className="go-back">
                <a href="#"></a>
              </li>
              {category.subCategories.map((subCategory) => (
                <li key={subCategory.id}>
                  <Link href={`/courses?category=${subCategory.slug || subCategory.name?.toLowerCase().replace(/\s+/g, '-') || ''}`}>
                    {subCategory.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </>
  )
}
