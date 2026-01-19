'use client'

// Barre de navigation principale (logo, recherche, login/sign up, icônes)
// Composant séparé pour une meilleure organisation

import { useSession, signOut } from 'next-auth/react'
import { useAuth } from '@/hooks/use-auth'
import Link from 'next/link'
import { useState } from 'react'

export function NavbarTop() {
  const { data: session } = useSession()
  const { user, isAuthenticated, isAdmin, isInstructor } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [showInfoDropdown, setShowInfoDropdown] = useState(false)

  return (
    <div className="container-xl">
      <nav className="navbar navbar-expand-lg bg-white">
        {/* Boutons mobile */}
        <ul className="mobile-header-buttons">
          <li>
            <a className="mobile-nav-trigger" href="#mobile-primary-nav">
              Menu<span></span>
            </a>
          </li>
          <li>
            <a className="mobile-search-trigger" href="#mobile-search">
              Search<span></span>
            </a>
          </li>
        </ul>

        {/* Logo */}
        <Link href="/" className="navbar-brand">
          <img
            src="/uploads/system/dark_logo.png"
            alt="PaniTech Academy"
            height="35"
            width="auto"
            style={{ display: 'block' }}
            onError={(e) => {
              e.currentTarget.src = '/logo.png'
            }}
          />
        </Link>

        {/* Menu de navigation (mobile) */}
        <div className="main-nav-wrap">
          {/* Menu mobile - sera implémenté si nécessaire */}
        </div>

        {/* Barre de recherche */}
        <form className={`inline-form ${isAuthenticated ? 'me-2' : 'me-auto'}`} action="/search" method="get" style={isAuthenticated ? { width: '100%', flex: '1' } : { flex: '1', maxWidth: '400px' }}>
          <div className="input-group search-box mobile-search">
            <input
              type="text"
              name="query"
              className="form-control"
              placeholder="Search for courses"
            />
            <div className="input-group-append">
              <button className="btn" type="submit">
                <i className="fas fa-search"></i>
              </button>
            </div>
          </div>
        </form>

        {/* Si utilisateur connecté */}
        {isAuthenticated ? (
          <>
            {/* Lien Admin */}
            {isAdmin && (
              <div className="instructor-box menu-icon-box">
                <div className="icon">
                  <Link
                    href="/dashboard/admin"
                    className="btn-hover-gray text-14px"
                    style={{
                      border: '1px solid transparent',
                      margin: '0px',
                      padding: '0px 8px',
                      fontSize: '14px',
                      width: 'max-content',
                      borderRadius: '5px',
                      maxHeight: '40px',
                      height: '40px',
                      lineHeight: '40px',
                    }}
                  >
                    Administrator
                  </Link>
                </div>
              </div>
            )}

            {/* Lien Instructeur */}
            {isInstructor && (
              <div className="instructor-box menu-icon-box ms-md-3">
                <div className="icon">
                  <Link
                    href="/dashboard/instructor"
                    className="btn-hover-gray text-14px"
                    style={{
                      border: '1px solid transparent',
                      margin: '0px',
                      padding: '0px 10px',
                      fontSize: '14px',
                      width: 'max-content',
                      borderRadius: '5px',
                      height: '40px',
                      lineHeight: '40px',
                    }}
                  >
                    Instructor
                  </Link>
                </div>
              </div>
            )}

            {/* Mes Cours */}
            <div className="instructor-box menu-icon-box">
              <div className="icon">
                <Link
                  href="/dashboard/student/my-courses"
                  className="btn-hover-gray text-14px"
                  style={{
                    border: '1px solid transparent',
                    margin: '0px',
                    padding: '0px 10px',
                    fontSize: '14px',
                    width: 'max-content',
                    borderRadius: '5px',
                    height: '40px',
                    lineHeight: '40px',
                  }}
                >
                  My courses
                </Link>
              </div>
            </div>

            {/* Notifications */}
            <div
              className="wishlist-box menu-icon-box"
              id="notification_items"
              onMouseEnter={() => setShowNotifications(true)}
              onMouseLeave={() => setShowNotifications(false)}
            >
              <div className="icon">
                <a href="#">
                  <i className="far fa-bell"></i>
                  <span className="number" id="notification_count">0</span>
                </a>
              </div>
              {showNotifications && (
                <div className="dropdown course-list-dropdown corner-triangle top-right">
                  <div className="list-wrapper">
                    <div className="item-list">
                      <div style={{ textAlign: 'right' }}>
                        <a href="javascript:void(0)">
                          <i className="fa fa-check"></i>
                        </a>
                        &nbsp;
                        <a href="/dashboard/student/notifications">
                          <i className="fa fa-gear"></i>
                        </a>
                        &nbsp;
                      </div>
                      <div
                        id="notification_box"
                        style={{ maxHeight: '50vh', overflowY: 'scroll' }}
                      >
                        <h5 className="text-center">No New Notifications.</h5>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <Link href="/dashboard/student/notifications">View All</Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <div
              className="wishlist-box menu-icon-box"
              id="wishlist_items"
              onMouseEnter={() => setShowWishlist(true)}
              onMouseLeave={() => setShowWishlist(false)}
            >
              <div className="icon">
                <Link href="/dashboard/student/wishlist">
                  <i className="far fa-heart"></i>
                  <span className="number">0</span>
                </Link>
              </div>
            </div>

            {/* Panier */}
            <div
              className="cart-box menu-icon-box"
              id="cart_items"
              onMouseEnter={() => setShowCart(true)}
              onMouseLeave={() => setShowCart(false)}
            >
              <div className="icon">
                <Link href="/cart">
                  <i className="fas fa-shopping-cart"></i>
                  <span className="number">0</span>
                </Link>
              </div>
            </div>

            {/* Menu utilisateur */}
            <div
              className="user-box menu-icon-box"
              onMouseEnter={() => setShowUserMenu(true)}
              onMouseLeave={() => setShowUserMenu(false)}
            >
              <div className="icon">
                <a href="javascript:;">
                  <img
                    src={user?.image || '/default-avatar.png'}
                    alt={user?.name || 'User'}
                    className="img-fluid"
                    style={{ width: '40px', height: '40px', borderRadius: '50%' }}
                  />
                </a>
              </div>
              {showUserMenu && (
                <div className="dropdown user-dropdown corner-triangle top-right radius-10">
                  <ul className="user-dropdown-menu radius-10">
                    <li className="dropdown-user-info">
                      <a href="javascript:;" className="radius-top-10">
                        <div className="clearfix">
                          <div className="user-image float-start">
                            <img
                              src={user?.image || '/default-avatar.png'}
                              alt={user?.name || 'User'}
                              style={{ width: '50px', height: '50px', borderRadius: '50%' }}
                            />
                          </div>
                          <div className="user-details">
                            <div className="user-name">
                              <span className="hi">Hi,</span>{' '}
                              {user?.name || 'User'}
                            </div>
                            <div className="user-email">
                              <span className="email">{user?.email}</span>
                              <span className="welcome">Welcome</span>
                            </div>
                          </div>
                        </div>
                      </a>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <Link href="/dashboard/student/my-courses">
                        <i className="far fa-gem"></i> My courses
                      </Link>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <Link href="/dashboard/student/wishlist">
                        <i className="far fa-heart"></i> My wishlist
                      </Link>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <Link href="/dashboard/student/messages">
                        <i className="far fa-envelope"></i> My messages
                      </Link>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <Link href="/dashboard/student/purchase-history">
                        <i className="fas fa-shopping-cart"></i> Purchase history
                      </Link>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <Link href="/dashboard/student/profile">
                        <i className="fas fa-user"></i> My profile
                      </Link>
                    </li>
                    <li className="user-dropdown-menu-item">
                      <a
                        className="radius-bottom-10 py-3"
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          signOut({ callbackUrl: '/' })
                        }}
                      >
                        <i className="fas fa-sign-out-alt"></i> Log out
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Sign-in-box caché pour utilisateur connecté */}
            <span className="signin-box-move-desktop-helper"></span>
            <div className="sign-in-box btn-group d-none">
              <button type="button" className="btn btn-sign-in">
                Log In
              </button>
              <button type="button" className="btn btn-sign-up">
                Sign Up
              </button>
            </div>
          </>
        ) : (
          /* Si utilisateur non connecté */
          <>
            {/* Panier - après la barre de recherche */}
            <div
              className="cart-box menu-icon-box"
              id="cart_items"
              onMouseEnter={() => setShowCart(true)}
              onMouseLeave={() => setShowCart(false)}
            >
              <div className="icon">
                <Link href="/cart">
                  <i className="fas fa-shopping-cart"></i>
                  <span className="number">0</span>
                </Link>
              </div>
            </div>

            {/* Helper span pour le positionnement (comme dans le PHP) */}
            <span className="signin-box-move-desktop-helper"></span>
            <div className="sign-in-box btn-group">
              <Link href="/login" className="btn btn-sign-in">
                Log in
              </Link>
              <Link href="/signup" className="btn btn-sign-up">
                Sign up
              </Link>
              <div
                style={{ marginLeft: '10px' }}
                className="dropdown"
                onMouseEnter={() => setShowInfoDropdown(true)}
                onMouseLeave={() => setShowInfoDropdown(false)}
              >
                <a
                  className="btn btn-secondary"
                  href="#"
                  role="button"
                  id="dropdownMenuLink"
                  aria-expanded={showInfoDropdown}
                >
                  <i className="fas fa-info"></i>
                </a>
                <div
                  className={`dropdown-content ${showInfoDropdown ? 'show' : ''}`}
                  aria-labelledby="dropdownMenuLink"
                >
                  <ul className="links list-unstyled">
                    <li>
                      <Link href="/about">About us</Link>
                    </li>
                    <li>
                      <Link href="/group-training">Group Training</Link>
                    </li>
                    <li>
                      <Link href="/talent">Talent</Link>
                    </li>
                    <li>
                      <a
                        href="https://careers.panidigital.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Career
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://affiliates.panitechacademy.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Affiliates
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </div>
  )
}
