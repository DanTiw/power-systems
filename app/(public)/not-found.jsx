export const metadata = { title: "Page not found | Vanguard Power Systems", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-intro intro-sand">
        <div className="container intro-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />404 / Not found</p>
            <h1>We can’t find<br />that page.</h1>
            <p className="intro-summary">The address may have changed. Browse the product catalog or return to Vanguard Power Systems’s home page.</p>
            <a className="button button-dark" href="/">Back to home <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
