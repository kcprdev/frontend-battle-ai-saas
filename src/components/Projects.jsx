import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Governed data pipelines',
    subtitle: 'AI-ready data with zero-surprise releases',
    category: 'Data ops',
    impact: 'Reduce delivery risk by 62%',
  },
  {
    title: 'Operations command center',
    subtitle: 'One place for alerts, approvals, and execution',
    category: 'Ops hub',
    impact: 'Cut mean time to resolution by 48%',
  },
  {
    title: 'Model performance hub',
    subtitle: 'Instant visibility across all production models',
    category: 'AI monitoring',
    impact: 'Drive confidence across every release',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <span className="eyebrow">Solutions</span>
        <h2>Project templates built for enterprise scale</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            className="project-card"
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          >
            <div className="project-card-badge">{project.category}</div>
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
            <div className="project-card-meta">
              <span>{project.impact}</span>
              <span>Explore</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
