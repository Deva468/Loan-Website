import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import classNames from 'classnames';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-container">
          <div className="top-left">
            <span><i className="fa-solid fa-phone"></i> 1800-123-4567</span>
            <span><i className="fa-solid fa-envelope"></i> loans@indusfinance.dummy</span>
          </div>
          <div className="top-right">
            <Link to="/customer-portal">Customer Portal</Link>
            <Link to="/track-application">Track Application</Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={classNames('navbar', { scrolled: isScrolled })} id="navbar">
        <div className="container nav-container">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <i className="fa-solid fa-industry"></i>
            </div>
            <span>IndusFinance</span>
          </Link>
          
          <ul className={classNames('nav-links', { 'mobile-open': isMobileMenuOpen })}>
            <li className="dropdown">
              <a href="#loan-type" onClick={(e) => e.preventDefault()}>Loan Type <i className="fa-solid fa-chevron-down"></i></a>
              <div className="dropdown-content">
                <Link to="/heavy-machinery">Heavy Machinery</Link>
                <Link to="/medical-equipment">Medical Equipment</Link>
                <Link to="/it-infrastructure">IT Infrastructure</Link>
                <Link to="/construction-equipment">Construction Equipment</Link>
              </div>
            </li>
            <li><Link to="/emi">EMI</Link></li>
            <li><Link to="/insurance">Insurance</Link></li>
            <li><Link to="/instant-emi">Instant EMI</Link></li>
            <li><Link to="/investment">Investment</Link></li>
            <li><Link to="/offers">Offers</Link></li>
            <li><Link to="/payments">Payments</Link></li>
            <li><Link to="/services">Services</Link></li>
          </ul>
          
          <div className="nav-actions">
            <Link to="/apply" className="btn btn-primary">Apply Now</Link>
            <button className="menu-btn" onClick={toggleMobileMenu}>
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
