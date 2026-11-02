export const metadata = { title: "Page Not Found | Power Metal Works", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-intro intro-sand">
        <div className="container intro-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" />404 / Not Found</p>
            <h1>We Cannot Find<br />That Page</h1>
            <p className="intro-summary">The address may have changed. Browse the product catalog or return to Power Metal Works’s home page.</p>
            <a className="button button-dark" href="/">Back to home <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
