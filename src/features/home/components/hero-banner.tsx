'use client'

// Hero Banner - Section principale de la page d'accueil

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Typed from 'typed.js'

interface HeroBannerProps {
  bannerTitle?: string
  bannerSubtitle?: string
  bannerDescription?: string
  bannerImage?: string
}

export function HeroBanner({
  bannerTitle = 'No Experience? No Problem',
  bannerSubtitle = "We'll Get You Job-Ready in 6 months or less",
  bannerDescription = '',
  bannerImage = '/uploads/system/banner_image.jpg',
}: HeroBannerProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const subtitleRef = useRef<HTMLHeadingElement>(null)
  const typedRef = useRef<Typed | null>(null)

  // Initialiser l'animation Typed.js
  useEffect(() => {
    // Attendre que le DOM soit prêt
    const initTyped = () => {
      const element = document.querySelector('#home_subtitle')
      if (element && bannerSubtitle) {
        // Détruire l'instance précédente si elle existe
        if (typedRef.current) {
          typedRef.current.destroy()
          typedRef.current = null
        }

        // Vider le contenu de l'élément avant d'initialiser Typed
        element.textContent = ''

        // Créer une nouvelle instance Typed avec le sélecteur (comme dans le site original)
        try {
          typedRef.current = new Typed('#home_subtitle', {
            strings: [bannerSubtitle],
            typeSpeed: 65,
            backDelay: 1500,
            loop: true,
            showCursor: true,
            cursorChar: '|',
          })
        } catch (error) {
          console.error('Erreur lors de l\'initialisation de Typed.js:', error)
        }
      }
    }

    // Délai pour s'assurer que le DOM est prêt
    const timer = setTimeout(initTyped, 100)

    // Cleanup
    return () => {
      clearTimeout(timer)
      if (typedRef.current) {
        typedRef.current.destroy()
        typedRef.current = null
      }
    }
  }, [bannerSubtitle])

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/courses?query=${encodeURIComponent(searchQuery)}`)
    } else {
      router.push('/courses')
    }
  }

  return (
    <section className="home-banner-area">
      <div className="home_row">
        <div className="home_search">
          <div className="home_search_inner">
            <h2 className="home_title">{bannerTitle}</h2>
            <h2 
              className="home_subtitle" 
              id="home_subtitle"
              ref={subtitleRef}
              data-text={bannerSubtitle}
              style={{ minHeight: '82px' }}
            ></h2>

            <form
              onSubmit={handleSearch}
              className="input-group input-group-search"
            >
              <input
                type="search"
                name="query"
                className="form-control"
                placeholder="What do you want to learn?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn" type="submit">
                <svg
                  viewBox="64 64 896 896"
                  focusable="false"
                  data-icon="search"
                  width="1.5em"
                  height="1.5em"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0011.6 0l43.6-43.5a8.2 8.2 0 000-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z"></path>
                </svg>
              </button>
            </form>
            <Link href="/courses" className="home-banner-area-btn">
              Browse courses
            </Link>

            {bannerDescription && (
              <p className="home_descr">{bannerDescription}</p>
            )}
          </div>
        </div>
        <div
          className="home_bg"
          style={{
            backgroundImage: `url('${bannerImage}')`,
          }}
        ></div>
      </div>
    </section>
  )
}
