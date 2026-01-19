// Page Contact

import { Metadata } from 'next'
import { ContactForm } from '@/features/contact/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact | PaniTech Academy',
  description: 'Contactez-nous',
}

export default function ContactPage() {
  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">Contactez-nous</h1>
            <p className="text-14px text-gray-600">
              Nous sommes là pour vous aider
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="bg-white p-4 radius-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
