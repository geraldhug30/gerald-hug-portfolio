import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">Gerald Hero C. Hug</p>
          <p className="footer-small">A professional profile built around experience and continuous learning.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/resume">Resume</Link>
          <Link href="/contact">Contact</Link>
          <a href="mailto:geraldhug92@gmail.com">Email me</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Gerald Hero C. Hug</p>
      </div>
    </footer>
  );
}
