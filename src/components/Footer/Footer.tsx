import "./Footer.css";

export default function Footer() {
  return (
    <footer className="Footer">
      <p>Copyright © 2026 Movie Explorer. All rights reservered.</p>
      <div className="footer-links">
        <a href="#" className="footer-link">
          Contact Us
        </a>
        <div className="divisor"></div>
        <a href="#" className="footer-link">
          Privacy Policy
        </a>
        <div className="divisor"></div>
        <a href="#" className="footer-link">
          Trademark Policy
        </a>
      </div>
    </footer>
  );
}
