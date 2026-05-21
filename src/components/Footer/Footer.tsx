import "./Footer.css";

export default function Footer() {
  return (
    <>
      <footer className="Footer">
        <div className="h-divisor"></div>
        <div className="footer-container">
          <p>Copyright © 2026 Movie Explorer. All rights reservered.</p>
          <div className="footer-links">
            <a href="#" className="footer-link">
              Contact Us
            </a>
            <div className="v-divisor"></div>
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
            <div className="v-divisor"></div>
            <a href="#" className="footer-link">
              Trademark Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
