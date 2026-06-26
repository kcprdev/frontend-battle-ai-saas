import { motion } from 'framer-motion'

const metrics = [
  { label: 'Active automations', value: 24 },
  { label: 'Policy incidents', value: 4 },
  { label: 'Model checks today', value: 102 },
]

export default function Dashboard() {
  return (
    <section className="dashboard" aria-label="Dashboard preview">
      <div className="dashboard-text">
        <span className="eyebrow">Operations</span>
        <h2>Control your AI stack from a single secure command center</h2>
        <p>
          View alerts, approvals, and workflow health in a high-performance interface designed for decision makers and operators.
        </p>
      </div>
      <motion.div
        className="dashboard-panel"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="dashboard-head">
          <span className="ring-label">Live</span>
          <div className="dashboard-ring">
            <div className="ring-chart">87%</div>
          </div>
        </div>
        <div className="dashboard-status">
          <div className="status-pill">
            <span className="status-dot" />
            <span>Realtime alerts active</span>
          </div>
          <p>Keep every team aligned with a single source of truth for model safety, drift, and pipeline health.</p>
        </div>
        <div className="dashboard-metrics">
          {metrics.map((metric) => (
            <div key={metric.label} className="dashboard-metric-card">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
