import { useMemo } from 'react'
import { pricingConfig, getPlanPrice, formatPrice } from '../config/pricing'

export default function Pricing({ billing, currency, onCurrencyChange, onBillingChange }) {
  const currentLabel = pricingConfig.currencyLabels[currency]
  const plans = useMemo(
    () => pricingConfig.plans.map((plan) => ({
      ...plan,
      price: getPlanPrice(plan, currency, billing),
    })),
    [currency, billing],
  )

  return (
    <section className="pricing" id="pricing">
      <div className="section-heading">
        <span className="eyebrow">Pricing</span>
        <h2>Flexible plans for teams of any scale</h2>
        <p>Choose the right plan for fast deployment, deep governance, and premium support.</p>
      </div>
      <div className="pricing-controls">
        <div className="currency-switcher" role="group" aria-label="Currency selector">
          {pricingConfig.currencies.map((code) => (
            <button
              key={code}
              type="button"
              className={code === currency ? 'active' : ''}
              onClick={() => onCurrencyChange(code)}
            >
              {code}
            </button>
          ))}
        </div>
        <div className="billing-switcher" role="group" aria-label="Billing period selector">
          {pricingConfig.billing.map((option) => (
            <button
              key={option}
              type="button"
              className={option === billing ? 'active' : ''}
              onClick={() => onBillingChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article key={plan.id} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <div className="pricing-value">
              <span>{currentLabel}</span>
              <strong>{formatPrice(plan.price)}</strong>
              <span>/ {billing === 'monthly' ? 'mo' : 'yr'}</span>
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <button type="button" className="button button-primary">
              Choose {plan.title}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
