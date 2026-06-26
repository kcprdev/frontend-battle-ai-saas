const partners = ['Arcadia', 'Helix', 'Pulse', 'Signal', 'North', 'Horizon']

export default function Partners() {
  return (
    <section className="partners" aria-label="Partner logos">
      <p className="partners-label">Trusted by AI-first enterprises</p>
      <div className="partners-grid">
        {partners.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </section>
  )
}
