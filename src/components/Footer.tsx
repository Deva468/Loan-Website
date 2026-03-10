import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col brand-col">
            <Link to="/" className="logo footer-logo">
              <div className="logo-icon"><i className="fa-solid fa-industry"></i></div>
              <span>IndusFinance</span>
            </Link>
            <p className="footer-desc">Empowering Indian industries with smart, flexible, and instant machinery loans. A complete ecosystem for all your financial and investment needs.</p>
            <div className="social-links">
              <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#"><i className="fa-brands fa-twitter"></i></a>
              <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            </div>
          </div>
          <div className="footer-col border-left">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/services">Loan Types</Link></li>
              <li><Link to="/instant-emi">Instant EMI</Link></li>
              <li><Link to="/investment">Investment</Link></li>
              <li><Link to="/insurance">Insurance Solutions</Link></li>
              <li><Link to="/offers">Special Offers</Link></li>
            </ul>
          </div>
          <div className="footer-col border-left">
            <h4>Customer Services</h4>
            <ul>
              <li><Link to="/payments">Make Payments</Link></li>
              <li><Link to="/statement">Loan Statement</Link></li>
              <li><Link to="/track-application">Track Application</Link></li>
              <li><Link to="/contact">Customer Support</Link></li>
              <li><Link to="/grievance">Grievance Redressal</Link></li>
            </ul>
          </div>
          <div className="footer-col border-left">
            <h4>Legal & Policy</h4>
            <ul>
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
              <li><Link to="/payment-terms">Payment Terms</Link></li>
              <li><Link to="/interest-rate-policy">Interest Rate Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-mid">
          <div className="disclaimer-text">
            <strong>Legal Concept & What This Website Is For:</strong> This static website serves as a digital application medium for industrial term loans and machinery finance. This portal is tailored to assist loan startup agencies and channel partners in streamlining borrower documentation, flexible payment terms, and legal compliances. This platform strictly abides by RBI guidelines regarding hypothecation protocols and priority sector lending targets. Dummy rates used for demonstration.
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 IndusFinance Agency. All rights reserved. Building Industries, Together.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
