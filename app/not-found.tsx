import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell inner-page not-found">
      <p className="eyebrow"><span className="index-mark" aria-hidden="true" />Error 404</p>
      <h1 className="page-title">Page out of place.</h1>
      <p className="page-lede">It may have moved. The portfolio and journal are still here.</p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/">Back to the studio</Link>
        <Link className="button button-outline" href="/writing/">Browse writing</Link>
      </div>
    </div>
  );
}
