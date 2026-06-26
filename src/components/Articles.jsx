import { motion } from 'framer-motion'

const articles = [
  {
    title: 'Building reliable AI operations for regulated industries',
    category: 'Operations',
    readingTime: '7 min read',
    excerpt: 'Secure AI workflows, audit trails, and governance designed for compliance-conscious teams.',
  },
  {
    title: 'Automating model guardrails across the deployment lifecycle',
    category: 'Governance',
    readingTime: '6 min read',
    excerpt: 'Layer policy checks into every release so your models deliver safe outcomes at scale.',
  },
  {
    title: 'How to scale AI workflows without adding overhead',
    category: 'Product',
    readingTime: '5 min read',
    excerpt: 'Unlock reusable automation blocks and eliminate manual approvals from AI delivery.',
  },
]

export default function Articles() {
  return (
    <section className="articles" id="articles">
      <div className="section-heading">
        <span className="eyebrow">Insights</span>
        <h2>Read how teams turn AI into reliable outcomes</h2>
      </div>
      <div className="article-grid">
        {articles.map((article) => (
          <motion.article
            key={article.title}
            className="article-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <span>{article.category}</span>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <div className="article-meta">
              <span>{article.readingTime}</span>
              <a href="#">Read article</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
