const faqs = [
  {
    question: 'Can Armory integrate with existing model repositories?',
    answer: 'Yes. Armory connects to data stores, model registries, and deployment platforms through a flexible API layer.',
  },
  {
    question: 'How is security enforced across AI workflows?',
    answer: 'Every workflow includes policy checks, role-based access, and audit logging for compliance and review.',
  },
  {
    question: 'Is there a dedicated enterprise onboarding path?',
    answer: 'Our enterprise plan includes bespoke onboarding, integration support, and operational reviews.',
  },
]

export default function FAQ() {
  return (
    <section className="faq" id="faq">
      <div className="section-heading">
        <span className="eyebrow">FAQ</span>
        <h2>Frequently asked questions</h2>
      </div>
      <div className="faq-list">
        {faqs.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
