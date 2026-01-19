// Page FAQ

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ | PaniTech Academy',
  description: 'Questions fréquemment posées',
}

export default function FAQPage() {
  const faqs = [
    {
      question: 'Comment puis-je m\'inscrire à un cours ?',
      answer:
        'Vous pouvez vous inscrire en créant un compte, puis en sélectionnant le cours de votre choix et en suivant le processus d\'inscription.',
    },
    {
      question: 'Les cours sont-ils gratuits ?',
      answer:
        'Nous proposons à la fois des cours gratuits et payants. Les cours payants offrent un contenu plus approfondi et un support personnalisé.',
    },
    {
      question: 'Puis-je obtenir un certificat ?',
      answer:
        'Oui, vous recevrez un certificat de complétion après avoir terminé un cours payant avec succès.',
    },
    {
      question: 'Puis-je accéder aux cours sur mobile ?',
      answer:
        'Oui, notre plateforme est entièrement responsive et accessible sur tous les appareils.',
    },
    {
      question: 'Y a-t-il un support disponible ?',
      answer:
        'Oui, nous offrons un support 24/7 pour tous nos étudiants via notre système de tickets.',
    },
  ]

  return (
    <section className="category-course-list-area">
      <div className="container">
        <div className="row mb-5 mt-3">
          <div className="col-md-12 text-center">
            <h1 className="fw-700 text-3xl font-bold mb-2">
              Questions fréquemment posées
            </h1>
            <p className="text-14px text-gray-600">
              Trouvez les réponses à vos questions
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="accordion" id="faqAccordion">
              {faqs.map((faq, index) => (
                <div key={index} className="accordion-item mb-3">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq-${index}`}
                    >
                      {faq.question}
                    </button>
                  </h2>
                  <div
                    id={`faq-${index}`}
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
