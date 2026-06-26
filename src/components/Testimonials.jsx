import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'Armory made AI deployment a predictable, auditable process across our entire engineering team.',
    name: 'Jordan Lee',
    role: 'VP of AI',
  },
  {
    quote: 'We cut manual reviews in half and finally trusted our model releases at scale.',
    name: 'Mina Patel',
    role: 'Head of Automation',
  },
  {
    quote: 'The visibility and compliance tools made our AI operations feel enterprise-ready overnight.',
    name: 'Avery Chen',
    role: 'Director of AI Reliability',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 5200)
    return () => window.clearInterval(interval)
  }, [isPaused])

  return (
    <section className="testimonials" id="testimonials">
      <div className="section-heading">
        <span className="eyebrow">Customer voice</span>
        <h2>Teams that depend on secure AI delivery</h2>
      </div>
      <div
        className="testimonial-carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={testimonials[activeIndex].name}
            className="testimonial-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <p>“{testimonials[activeIndex].quote}”</p>
            <footer>
              <strong>{testimonials[activeIndex].name}</strong>
              <span>{testimonials[activeIndex].role}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="testimonial-controls">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={index === activeIndex ? 'testimonial-dot active' : 'testimonial-dot'}
              aria-label={`Show testimonial from ${item.name}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
