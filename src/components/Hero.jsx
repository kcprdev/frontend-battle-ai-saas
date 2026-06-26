import { useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

const heroMotion = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const floatingBadges = [
  { label: 'Governance', top: '12%', left: '8%' },
  { label: 'Monitoring', top: '22%', left: '68%' },
  { label: 'Orchestration', top: '68%', left: '16%' },
  { label: 'Security', top: '74%', left: '64%' },
]

export default function Hero() {
  const panelRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-40, 40], [12, -12])
  const rotateY = useTransform(x, [-40, 40], [-15, 15])

  const handleMouseMove = (event) => {
    if (!panelRef.current) return
    const rect = panelRef.current.getBoundingClientRect()
    const deltaX = event.clientX - rect.left - rect.width / 2
    const deltaY = event.clientY - rect.top - rect.height / 2
    x.set(deltaX / 18)
    y.set(deltaY / 18)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.section
      className="hero"
      id="home"
      initial="hidden"
      animate="visible"
      variants={heroMotion}
    >
      <div className="hero-copy">
        <span className="eyebrow">AI operations for the next generation of enterprise teams</span>
        <h1>Armory AI powers every step from model creation to production deployment.</h1>
        <p>
          Combine governance, real-time intelligence, and deeply automated workflows in one premium platform designed for speed,
          reliability, and enterprise trust.
        </p>
        <div className="hero-actions">
          <motion.a
            className="button button-primary"
            href="#pricing"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Request demo
          </motion.a>
          <motion.a
            className="button button-secondary"
            href="#features"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore features
          </motion.a>
        </div>
        <div className="hero-support">
          <div>
            <strong>250+</strong>
            <span>enterprise teams onboarded</span>
          </div>
          <div>
            <strong>99.99%</strong>
            <span>platform uptime guarantee</span>
          </div>
          <div>
            <strong>1.8M</strong>
            <span>hours saved by automation</span>
          </div>
        </div>
      </div>

      <div className="hero-media" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
        <div className="hero-background-glow" aria-hidden="true" />
        {floatingBadges.map((badge) => (
          <motion.div
            key={badge.label}
            className="hero-badge"
            style={{ top: badge.top, left: badge.left }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {badge.label}
          </motion.div>
        ))}

        <motion.div
          ref={panelRef}
          className="hero-panel"
          style={{ rotateX, rotateY }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <div className="hero-dashboard-card">
            <div className="dashboard-topline">
              <span>Armory Fleet</span>
              <small>Live Ops</small>
            </div>
            <div className="dashboard-stats">
              <div>
                <strong>87%</strong>
                <span>Workflow health</span>
              </div>
              <div>
                <strong>24</strong>
                <span>Active jobs</span>
              </div>
            </div>
            <div className="dashboard-chart">
              <div className="chart-bar chart-bar-1" />
              <div className="chart-bar chart-bar-2" />
              <div className="chart-bar chart-bar-3" />
              <div className="chart-bar chart-bar-4" />
              <div className="chart-bar chart-bar-5" />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          whileHover={{ y: -8 }}
        >
          <div className="hero-card-label">Live preview</div>
          <video
            className="hero-video"
            src="/assets/demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Armory AI product preview"
          />
          <div className="hero-card-footer">
            <strong>Armory control center</strong>
            <span>Command AI workflows across teams and pipelines.</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
