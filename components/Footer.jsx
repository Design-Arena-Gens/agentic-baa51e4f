export function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <small>© {new Date().getFullYear()} Aurora</small>
        <nav aria-label="Footer" className="footer-links">
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
        </nav>
        <div style={{ textAlign: 'right' }}>
          <small>Designed with <span aria-hidden>★</span> in neutral tones and <span style={{ color: 'var(--brand)', fontWeight: 700 }}>#6C63FF</span></small>
        </div>
      </div>
    </footer>
  );
}
