'use client'

// Footer - Respecte le design original

import Link from 'next/link'
import { useEffect } from 'react'

export function Footer() {
  useEffect(() => {
    // Script Support Board Chat
    // Désactivé en développement local pour éviter les erreurs CORS
    // Réactiver en production si nécessaire
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
      const script1 = document.createElement('script')
      script1.src = 'https://chat.panitechacademy.com/supportboard/js/min/jquery.min.js'
      script1.async = true
      document.body.appendChild(script1)

      const script2 = document.createElement('script')
      script2.id = 'sbinit'
      script2.src = 'https://chat.panitechacademy.com/supportboard/js/main.js'
      script2.async = true
      document.body.appendChild(script2)
    }
  }, [])

  return (
    <footer className="d-print-none">
      <div style={{ paddingBottom: '45px' }} className="container margin_120_95">
        <div className="row">
          {/* Logo et description */}
          <div className="col-lg-3 col-md-6 footer_logo">
            <p>
              <img
                src="/uploads/system/light_logo.png"
                width="160"
                alt="logo"
                onError={(e) => {
                  e.currentTarget.src = '/logo.png'
                }}
              />
            </p>
            <p>Votre plateforme d&apos;apprentissage en ligne</p>
            <p>Formation professionnelle de qualité</p>
          </div>

          {/* Notre entreprise */}
          <div className="col-lg-3 col-md-6 ml-lg-auto">
            <h5>Notre entreprise</h5>
            <ul className="links list-unstyled">
              <li>
                <Link href="/about">À propos</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
              <li>
                <Link href="/group-training">Formation en groupe</Link>
              </li>
              <li>
                <Link href="/talent">Talent</Link>
              </li>
              <li>
                <a
                  href="https://panicomputer.com/careers"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Carrière
                </a>
              </li>
              <li>
                <a
                  href="https://club.panitechacademy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Notre communauté
                </a>
              </li>
              <li>
                <a
                  href="https://panicomputer.com/shop/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PaniTech Shop
                </a>
              </li>
              <li>
                <Link href="/contact">Contactez-nous</Link>
              </li>
            </ul>
          </div>

          {/* Liens utiles */}
          <div className="col-lg-3 col-md-6 ml-lg-auto">
            <h5>Liens utiles</h5>
            <ul className="links list-unstyled">
              <li>
                <Link href="/blogs">Blog</Link>
              </li>
              <li>
                <Link href="/sitemap">Plan du site</Link>
              </li>
              <li>
                <Link href="/become-instructor">Devenir instructeur</Link>
              </li>
              <li>
                <Link href="/success-stories">Histoires de succès</Link>
              </li>
            </ul>
            <a className="btn btn-primary" href="/affiliate">
              Parrainer et gagner
            </a>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5>Contactez-nous</h5>
            <ul className="contacts list-unstyled">
              <li>
                <a href="tel:+12403963196">
                  <i className="ti-mobile"></i> +1 (240) 396-3196
                </a>
              </li>
              <li>
                <a href="mailto:info@panitechacademy.com">
                  <i className="ti-email"></i> info@panitechacademy.com
                </a>
              </li>
            </ul>
            <strong>Adresse</strong>
            <br />
            PaniTech Academy
            <br />
            <div className="hi-icon-effect-1">
              <a
                className="hi-icon icon"
                style={{ background: '#3B5998' }}
                href="https://www.facebook.com/panitechacademy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a
                className="hi-icon icon"
                style={{ background: '#1DA1F2' }}
                href="https://twitter.com/panitechacademy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                className="hi-icon icon"
                style={{ background: '#0077B5' }}
                href="https://www.linkedin.com/company/panitech-academy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                className="hi-icon icon"
                style={{ background: '#FF0000' }}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
            <div className="mt-4">
              <div id="buttonInstallPWA"></div>
            </div>
          </div>
        </div>

        {/* Ligne de séparation */}
        <hr style={{ borderColor: '#2EADE2', opacity: 1.5 }} />

        {/* Bas de page */}
        <div className="row">
          <div className="col-md-7">
            <ul id="additional_links">
              <li>
                <Link href="/terms">Conditions générales</Link>
              </li>
              <li>
                <Link href="/privacy">Politique de confidentialité</Link>
              </li>
              <li>
                <Link href="/login">Connexion</Link>
              </li>
              <li>
                <Link href="/signup">Inscription</Link>
              </li>
              <li>
                <Link href="/refund-policy">Politique de remboursement</Link>
              </li>
            </ul>
          </div>
          <div className="col-md-2">
            <div id="google_translate_element"></div>
          </div>
          <div className="col-md-3">
            <div id="copy">
              ©{' '}
              <a href="https://panitechacademy.com" style={{ color: 'unset' }}>
                2017-{new Date().getFullYear()} PaniTech Academy
              </a>
            </div>
          </div>
        </div>
        <br />
      </div>
    </footer>
  )
}
