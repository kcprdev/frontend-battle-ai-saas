export default function Newsletter() {
  return (
    <section className="newsletter" aria-label="Newsletter signup">
      <div>
        <span className="eyebrow">Stay current</span>
        <h2>Weekly intelligence for AI teams that move fast</h2>
        <p>Join the Armory newsletter for product insights, automation best practices, and platform updates.</p>
      </div>
      <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" placeholder="jane@company.com" required />
        <button type="submit" className="button button-primary">Subscribe</button>
      </form>
    </section>
  )
}
