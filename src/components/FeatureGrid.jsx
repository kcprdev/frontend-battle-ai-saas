import { motion } from 'framer-motion'

const features = [
  {
    id: 'pipeline',
    title: 'Autonomous pipelines',
    description: 'Define end-to-end AI workflows with dynamic decisioning, data validation, and continuous deployment.',
    icon: '/assets/SVGs/arrow-path.svg',
    variant: 'large',
  },
  {
    id: 'monitor',
    title: 'Real-time monitoring',
    description: 'Track model performance, drift, and risk with dashboards built for business and engineering teams.',
    icon: '/assets/SVGs/chart-pie.svg',
    variant: 'small',
  },
  {
    id: 'governance',
    title: 'Governance controls',
    description: 'Control access, compliance, and audit trails across every workflow, dataset, and model release.',
    icon: '/assets/SVGs/cog-8-tooth.svg',
    variant: 'small',
  },
  {
    id: 'orchestration',
    title: 'AI orchestration',
    description: 'Connect third-party tools, data sources, and custom code through a unified runtime layer.',
    icon: '/assets/SVGs/link-solid.svg',
    variant: 'small',
  },
  {
    id: 'velocity',
    title: 'Delivery velocity',
    description: 'Turn ideas into deployed automation faster with reusable blocks, templates, and guardrails.',
    icon: '/assets/SVGs/arrow-trending-up.svg',
    variant: 'small',
  },
]

const itemMotion = {
  hover: { y: -6, boxShadow: '0 18px 50px rgba(255,255,255,0.12)' },
  rest: { y: 0, boxShadow: '0 0 0 rgba(0,0,0,0)' },
}

export default function FeatureGrid({ activeFeature, onSelect }) {
  return (
    <section className="feature-grid" id="features">
      <div className="section-heading">
        <span className="eyebrow">Capabilities</span>
        <h2>One platform for every AI operation</h2>
        <p>
          From experimentation to enterprise rollout, Armory gives your team a secure foundation for AI-powered products.
        </p>
      </div>
      <div className="feature-grid-layout">
        <div className="feature-grid-cards">
          {features.map((feature) => (
            <motion.button
              key={feature.id}
              type="button"
              className={`feature-card ${feature.variant} ${activeFeature === feature.id ? 'active' : ''}`}
              onClick={() => onSelect(feature.id)}
              aria-pressed={activeFeature === feature.id}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              animate="rest"
              variants={itemMotion}
            >
              <img src={feature.icon} alt="" aria-hidden="true" />
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="feature-grid-accordion">
          {features.map((feature) => (
            <div key={feature.id} className="accordion-item">
              <button
                type="button"
                className={`accordion-trigger ${activeFeature === feature.id ? 'open' : ''}`}
                onClick={() => onSelect(feature.id)}
                aria-expanded={activeFeature === feature.id}
              >
                <div>
                  <img src={feature.icon} alt="" aria-hidden="true" />
                  <span>{feature.title}</span>
                </div>
                <span className="accordion-icon">{activeFeature === feature.id ? '−' : '+'}</span>
              </button>
              <motion.div
                className="accordion-panel"
                initial={false}
                animate={{ height: activeFeature === feature.id ? 'auto' : 0, opacity: activeFeature === feature.id ? 1 : 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <p>{feature.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
