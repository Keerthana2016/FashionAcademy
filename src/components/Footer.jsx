import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <div className="footer__brand-row">
            <img src="/logo-mark.png" alt="" className="footer__logo" width="40" height="40" />
            <span className="footer__name">SOWTHAS Fashion Academy</span>
          </div>
          <p>Empowering your style, inside and outside.</p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <a href="#about">Our Story</a>
          <a href="#founder">Founder</a>
          <a href="#programs">Programs</a>
          <a href="#why-us">Why Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer__legal">© {year} SOWTHAS Fashion Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
