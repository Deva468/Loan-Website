import { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<{
    status: 'idle' | 'analyzing' | 'success';
    message: string;
  }>({ status: 'idle', message: 'Verify Now' });

  const handleEligibilityCheck = () => {
    if (analyzing) return;
    setAnalyzing(true);
    setEligibilityResult({ status: 'analyzing', message: 'Analyzing...' });
    
    setTimeout(() => {
      setAnalyzing(false);
      setEligibilityResult({ status: 'success', message: 'Eligible for ₹5 Cr+' });
      
      setTimeout(() => {
        setEligibilityResult({ status: 'idle', message: 'Verify Now' });
      }, 3000);
    }, 1500);
  };

  return (
    <>
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="badge">
              <span className="badge-dot"></span> Special Industrial Offer
            </div>
            <h1>Scale Your Production With <span className="text-gradient">Precision Financing</span></h1>
            <p>Unlock the potential of your manufacturing unit. Secure quick, collateral-free industrial equipment loans customized for your cash flows.</p>
            <div className="hero-highlights">
              <div className="highlight-item">
                <i className="fa-solid fa-percent"></i>
                <span>Starting at <strong>8.5% p.a.*</strong></span>
              </div>
              <div className="highlight-item">
                <i className="fa-solid fa-bolt"></i>
                <span>Approval in <strong>48 Hours</strong></span>
              </div>
            </div>
            <div className="hero-actions">
              <Link to="/apply" className="btn btn-primary btn-large glow-effect">Get Business Loan <i className="fa-solid fa-arrow-right"></i></Link>
              <Link to="/emi" className="btn btn-secondary btn-large">Calculate EMI</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="card-stack">
              <div className="glass-card card-back"></div>
              <div className="glass-card card-front">
                <div className="card-header">
                  <div>
                    <h3 className="card-title">Approved Loan</h3>
                    <p className="card-subtitle">Ready for disbursement</p>
                  </div>
                  <div className="status-icon"><i className="fa-solid fa-check"></i></div>
                </div>
                <div className="card-amount">₹ 5,00,00,000</div>
                <div className="card-details">
                  <div className="detail-col">
                    <span className="label">Interest</span>
                    <span className="val">8.5% p.a.</span>
                  </div>
                  <div className="detail-col">
                    <span className="label">Tenure</span>
                    <span className="val">60 Months</span>
                  </div>
                </div>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '100%' }}></div>
                  </div>
                  <span className="progress-text">100% Processed</span>
                </div>
              </div>
              <div className="floating-badge badge-1">
                <i className="fa-solid fa-shield-halved"></i>
                <span>Zero Collateral</span>
              </div>
              <div className="floating-badge badge-2">
                <i className="fa-solid fa-stopwatch"></i>
                <span>Instant Process</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Why Us Section */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="section-heading text-center">
            <h2>Why This Agency Is Completely Flexible</h2>
            <p>We understand that industrial revenue cycles are complex. Our solutions adapt to your business, not the other way around.</p>
          </div>
          <div className="grid-3">
            <div className="feature-card reveal-up active">
              <div className="icon-box primary"><i className="fa-solid fa-calendar-days"></i></div>
              <h3>Flexible Payment Terms</h3>
              <p>Match your repayments with your cash flow. Choose step-up, step-down, or balloon EMI patterns to ensure minimal strain on working capital.</p>
            </div>
            <div className="feature-card reveal-up active" style={{ transitionDelay: '100ms' }}>
              <div className="icon-box warning"><i className="fa-solid fa-scale-balanced"></i></div>
              <h3>Simplified Legal Issues</h3>
              <p>Standardized, transparent contracts with no hidden clauses. Our legal team assists with quick hypothecation and hassle-free NOC issuance.</p>
            </div>
            <div className="feature-card reveal-up active" style={{ transitionDelay: '200ms' }}>
              <div className="icon-box success"><i className="fa-solid fa-handshake-angle"></i></div>
              <h3>Agency & Partner Support</h3>
              <p>Designed for loan agencies with robust API integrations, real-time application tracking, and dedicated relationship managers for swift operations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Criteria & Eligibility */}
      <section className="section criteria-section bg-light" id="criteria">
        <div className="container">
          <div className="grid-2 align-center">
            <div className="content-side reveal-left active">
              <div className="section-heading">
                <span className="sub-heading">ELIGIBILITY</span>
                <h2>Loan Criteria for Availing</h2>
                <p>Our completely digital analysis looks beyond traditional metrics to provide you with higher eligibility limits.</p>
              </div>
              <ul className="criteria-list">
                <li>
                  <div className="check-icon"><i className="fa-solid fa-check"></i></div>
                  <div className="criteria-text">
                    <strong>Business Vintage</strong>
                    <span>Minimum 3 years of operational history in manufacturing, processing, or related sectors.</span>
                  </div>
                </li>
                <li>
                  <div className="check-icon"><i className="fa-solid fa-check"></i></div>
                  <div className="criteria-text">
                    <strong>Financial Stability</strong>
                    <span>Cash profit for the last 2 consecutive financial years with a positive net worth.</span>
                  </div>
                </li>
                <li>
                  <div className="check-icon"><i className="fa-solid fa-check"></i></div>
                  <div className="criteria-text">
                    <strong>Credit History</strong>
                    <span>A CIBIL score of 680+ for the primary applicant/directors.</span>
                  </div>
                </li>
                <li>
                  <div className="check-icon"><i className="fa-solid fa-check"></i></div>
                  <div className="criteria-text">
                    <strong>Turnover Requirements</strong>
                    <span>Minimum annual turnover of ₹1 Crore (Varies based on requested loan amount).</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="image-side reveal-right active">
              <div className="interactive-box">
                <h3>Check Your Eligibility Instantly</h3>
                <form className="eligibility-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <label>Annual Turnover (₹)</label>
                    <select className="form-control">
                      <option>1 Cr - 5 Cr</option>
                      <option>5 Cr - 20 Cr</option>
                      <option>Above 20 Cr</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Business Vintage (Years)</label>
                    <input type="number" className="form-control" placeholder="e.g. 5" min="1" />
                  </div>
                  <div className="form-group">
                    <label>Required Amount (₹)</label>
                    <input type="number" className="form-control" placeholder="e.g. 5000000" />
                  </div>
                  <button 
                    type="button" 
                    className={`btn btn-block ${eligibilityResult.status === 'success' ? '' : 'btn-primary'}`}
                    style={eligibilityResult.status === 'success' ? { backgroundColor: 'var(--accent)', color: 'white' } : {}}
                    onClick={handleEligibilityCheck}
                    disabled={analyzing}
                  >
                    {eligibilityResult.status === 'analyzing' ? (
                      <><i className="fa-solid fa-circle-notch fa-spin"></i> Analyzing...</>
                    ) : eligibilityResult.status === 'success' ? (
                      <><i className="fa-solid fa-check"></i> Eligible for ₹5 Cr+</>
                    ) : (
                      <>Verify Now <i className="fa-solid fa-arrow-right"></i></>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="section docs-section" id="documents">
        <div className="container">
          <div className="section-heading text-center">
            <span className="sub-heading">PAPERWORK</span>
            <h2>Documents Required</h2>
            <p>Keep these documents handy for a seamless, 100% paperless approval process.</p>
          </div>
          <div className="docs-grid">
            <div className="doc-box reveal-up active">
              <div className="doc-icon"><i className="fa-regular fa-id-badge"></i></div>
              <h4>KYC Documents</h4>
              <p>PAN Card, Aadhaar Card of Promoters, Directors, and the Entity.</p>
            </div>
            <div className="doc-box reveal-up active" style={{ transitionDelay: '100ms' }}>
              <div className="doc-icon"><i className="fa-solid fa-chart-line"></i></div>
              <h4>Financial Statements</h4>
              <p>Audited Balance Sheet & P&L (last 2 years), Tax Audit Reports.</p>
            </div>
            <div className="doc-box reveal-up active" style={{ transitionDelay: '200ms' }}>
              <div className="doc-icon"><i className="fa-solid fa-building-columns"></i></div>
              <h4>Bank Statements</h4>
              <p>Latest 6 months bank statements of all primary operating accounts.</p>
            </div>
            <div className="doc-box reveal-up active" style={{ transitionDelay: '300ms' }}>
              <div className="doc-icon"><i className="fa-solid fa-file-invoice-dollar"></i></div>
              <h4>Equipment Quotation</h4>
              <p>Proforma invoice from the authorized OEM or vendor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fees & Charges */}
      <section className="section fees-section bg-light" id="fees">
        <div className="container">
          <div className="section-heading text-center">
            <span className="sub-heading">TRANSPARENCY</span>
            <h2>Fees and Charges</h2>
            <p>We believe in absolute transparency. What you see is exactly what you pay.</p>
          </div>
          <div className="table-wrapper reveal-up active">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Charge Description</th>
                  <th>Applicable Amount / Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Charge Description"><strong>Rate of Interest</strong></td>
                  <td data-label="Applicable Amount / Rate">Starting from <strong>8.5% p.a.</strong> (Dummy Rate based on profile)</td>
                </tr>
                <tr>
                  <td data-label="Charge Description"><strong>Processing Fee</strong></td>
                  <td data-label="Applicable Amount / Rate">Up to 1.5% of the loan amount + applicable taxes</td>
                </tr>
                <tr>
                  <td data-label="Charge Description"><strong>Foreclosure Charges</strong></td>
                  <td data-label="Applicable Amount / Rate">Nil for term loans on floating rates after 1st year*</td>
                </tr>
                <tr>
                  <td data-label="Charge Description"><strong>Part-Prepayment Penalty</strong></td>
                  <td data-label="Applicable Amount / Rate">2% on the principal outstanding being prepaid</td>
                </tr>
                <tr>
                  <td data-label="Charge Description"><strong>Penal Interest</strong></td>
                  <td data-label="Applicable Amount / Rate">24% p.a. calculated on the overdue installment</td>
                </tr>
                <tr>
                  <td data-label="Charge Description"><strong>Documentation / Stamp Duty</strong></td>
                  <td data-label="Applicable Amount / Rate">At actuals, as per respective State acts</td>
                </tr>
              </tbody>
            </table>
            <div className="table-note">
              <p><i className="fa-solid fa-circle-info"></i> *Subject to terms and conditions. The rates and fees mentioned above are indicative and subject to change without prior notice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section" id="apply">
        <div className="cta-container">
          <div className="container">
            <div className="cta-content text-center">
              <h2>Ready to upgrade your manufacturing capability?</h2>
              <p>Join thousands of industries that trust IndusFinance for their machinery capital requirements.</p>
              <div className="cta-buttons">
                <Link to="/apply" className="btn btn-primary btn-large glow-effect">Apply For Loan Now</Link>
                <Link to="/contact" className="btn btn-secondary btn-large" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white', background: 'transparent' }}>Request Call Back</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
