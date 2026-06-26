import { Suspense, lazy, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

const Partners = lazy(() => import('./components/Partners.jsx'))
const FeatureGrid = lazy(() => import('./components/FeatureGrid.jsx'))
const Statistics = lazy(() => import('./components/Statistics.jsx'))
const Projects = lazy(() => import('./components/Projects.jsx'))
const Workflow = lazy(() => import('./components/Workflow.jsx'))
const Dashboard = lazy(() => import('./components/Dashboard.jsx'))
const Pricing = lazy(() => import('./components/Pricing.jsx'))
const Testimonials = lazy(() => import('./components/Testimonials.jsx'))
const Articles = lazy(() => import('./components/Articles.jsx'))
const FAQ = lazy(() => import('./components/FAQ.jsx'))
const Newsletter = lazy(() => import('./components/Newsletter.jsx'))
const Footer = lazy(() => import('./components/Footer.jsx'))

function App() {
  const [activeFeature, setActiveFeature] = useState('pipeline')
  const [currency, setCurrency] = useState('USD')
  const [billing, setBilling] = useState('monthly')

  return (
    <main className="app-shell">
      <Navbar />
      <Hero />
      <Suspense fallback={<div className="page-loader">Loading premium experience…</div>}>
        <Partners />
        <FeatureGrid activeFeature={activeFeature} onSelect={setActiveFeature} />
        <Statistics />
        <Projects />
        <Workflow />
        <Dashboard />
        <Pricing
          currency={currency}
          billing={billing}
          onCurrencyChange={setCurrency}
          onBillingChange={setBilling}
        />
        <Testimonials />
        <Articles />
        <FAQ />
        <Newsletter />
        <Footer />
      </Suspense>
    </main>
  )
}

export default App
