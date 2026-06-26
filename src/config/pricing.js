export const pricingConfig = {
  currencies: ['USD', 'EUR', 'INR'],
  plans: [
    {
      id: 'starter',
      title: 'Starter',
      description: 'Launch pilot workflows with curated AI templates.',
      monthly: { USD: 29, EUR: 27, INR: 2299 },
      features: ['Up to 10 seats', 'Core automation', 'Email support'],
    },
    {
      id: 'growth',
      title: 'Growth',
      description: 'Scale operations with integrated governance and analytics.',
      monthly: { USD: 99, EUR: 89, INR: 7999 },
      featured: true,
      features: ['Unlimited workflows', 'Advanced monitoring', 'Priority support'],
    },
    {
      id: 'enterprise',
      title: 'Enterprise',
      description: 'Built for custom AI stacks, compliance, and mission-critical launches.',
      monthly: { USD: 249, EUR: 229, INR: 19999 },
      features: ['Custom SLAs', 'Dedicated success', 'Enterprise security'],
    },
  ],
  billing: ['monthly', 'annual'],
  currencyLabels: { USD: '$', EUR: '€', INR: '₹' },
};

export function getPlanPrice(plan, currency, billing) {
  const monthlyValue = plan.monthly[currency];
  if (billing === 'annual') {
    return Math.round(monthlyValue * 12 * 0.8);
  }
  return monthlyValue;
}

export function formatPrice(value) {
  return value.toLocaleString('en-US');
}
