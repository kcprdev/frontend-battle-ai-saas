import { useEffect, useRef, useState } from 'react'

const stats = [
  { label: 'Models deployed', target: 74, suffix: 'K' },
  { label: 'Workflows automated', target: 18, suffix: 'M' },
  { label: 'Operations reduced', target: 5.2, suffix: 'M' },
]

const formatValue = (value, suffix) => {
  if (suffix === 'M') {
    return `${value.toFixed(1)}${suffix}`
  }
  return `${value}${suffix}`
}

export default function Statistics() {
  const ref = useRef(null)
  const [values, setValues] = useState(stats.map(() => 0))

  useEffect(() => {
    let animationFrame
    let started = false
    const onIntersect = (entries, observer) => {
      if (!entries[0].isIntersecting || started) return
      started = true
      const startTime = performance.now()
      const duration = 1500

      const animate = (timestamp) => {
        const progress = Math.min((timestamp - startTime) / duration, 1)
        setValues(
          stats.map((stat) => {
            const current = stat.target * progress
            return stat.suffix === 'M' ? Math.round(current * 10) / 10 : Math.round(current)
          }),
        )
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        }
      }

      animationFrame = requestAnimationFrame(animate)
      observer.disconnect()
    }

    const observer = new IntersectionObserver(onIntersect, { threshold: 0.45 })
    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section className="statistics" aria-label="Platform statistics" ref={ref}>
      {stats.map((item, index) => (
        <div key={item.label} className="stat-card">
          <span>{formatValue(values[index], item.suffix)}</span>
          <p>{item.label}</p>
        </div>
      ))}
    </section>
  )
}
