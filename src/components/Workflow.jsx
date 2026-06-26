import { motion } from 'framer-motion'

const steps = [
  { title: 'Plan', text: 'Define objectives, compliance checks, and team approvals for every AI initiative.' },
  { title: 'Build', text: 'Create reusable automation blocks that connect data, models, and business rules.' },
  { title: 'Launch', text: 'Deploy with confidence using live validation, rollback controls, and scheduling.' },
]

const cardMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.14, ease: 'easeOut' } }),
}

export default function Workflow() {
  return (
    <section className="workflow" id="workflow">
      <div className="workflow-intro">
        <span className="eyebrow">Workflow</span>
        <h2>From concept to production without manual handoffs</h2>
        <p>Align engineering, analytics, and compliance to deliver AI outcomes with speed and transparency.</p>
      </div>
      <div className="workflow-grid">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            className="workflow-step"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardMotion}
          >
            <div className="step-index">0{index + 1}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.div>
        ))}
        <div className="workflow-line" aria-hidden="true" />
      </div>
    </section>
  )
}
