const fs = require('fs');
const path = require('path');

const pages = [
  { name: 'emi', title: 'EMI Calculator' },
  { name: 'insurance', title: 'Industrial Insurance' },
  { name: 'instant-emi', title: 'Instant EMI Approvals' },
  { name: 'investment', title: 'Investment Opportunities' },
  { name: 'offers', title: 'Special Offers' },
  { name: 'payments', title: 'Make Payments' },
  { name: 'services', title: 'Our Services' },
  { name: 'apply', title: 'Apply Now' },
  { name: 'contact', title: 'Contact Us / Call Back' },
  { name: 'heavy-machinery', title: 'Heavy Machinery Loans' },
  { name: 'medical-equipment', title: 'Medical Equipment Loans' },
  { name: 'it-infrastructure', title: 'IT Infrastructure Loans' },
  { name: 'construction-equipment', title: 'Construction Equipment Loans' },
  { name: 'customer-portal', title: 'Customer Portal' },
  { name: 'track-application', title: 'Track Application' },
  { name: 'statement', title: 'Loan Statement' },
  { name: 'grievance', title: 'Grievance Redressal' },
  { name: 'terms', title: 'Terms & Conditions' },
  { name: 'privacy', title: 'Privacy Policy' },
  { name: 'disclaimer', title: 'Disclaimer' },
  { name: 'payment-terms', title: 'Payment Terms' },
  { name: 'interest-rate-policy', title: 'Interest Rate Policy' }
];

let indexHtml = fs.readFileSync('index.html', 'utf8');

// Replacements in index.html to link to new pages correctly
indexHtml = indexHtml.replace(/href="#loan-type"/g, 'href="#"');
indexHtml = indexHtml.replace(/<a href="#">Heavy Machinery<\/a>/g, '<a href="heavy-machinery.html">Heavy Machinery</a>');
indexHtml = indexHtml.replace(/<a href="#">Medical Equipment<\/a>/g, '<a href="medical-equipment.html">Medical Equipment</a>');
indexHtml = indexHtml.replace(/<a href="#">IT Infrastructure<\/a>/g, '<a href="it-infrastructure.html">IT Infrastructure</a>');
indexHtml = indexHtml.replace(/<a href="#">Construction Equipment<\/a>/g, '<a href="construction-equipment.html">Construction Equipment</a>');

indexHtml = indexHtml.replace(/href="#emi"/g, 'href="emi.html"');
indexHtml = indexHtml.replace(/href="#insurance"/g, 'href="insurance.html"');
indexHtml = indexHtml.replace(/href="#instant-emi"/g, 'href="instant-emi.html"');
indexHtml = indexHtml.replace(/href="#investment"/g, 'href="investment.html"');
indexHtml = indexHtml.replace(/href="#offers"/g, 'href="offers.html"');
indexHtml = indexHtml.replace(/href="#payments"/g, 'href="payments.html"');
indexHtml = indexHtml.replace(/href="#services"/g, 'href="services.html"');
indexHtml = indexHtml.replace(/href="#apply"/g, 'href="apply.html"');

indexHtml = indexHtml.replace(/<a href="#">Customer Portal<\/a>/g, '<a href="customer-portal.html">Customer Portal</a>');
indexHtml = indexHtml.replace(/<a href="#">Track Application<\/a>/g, '<a href="track-application.html">Track Application</a>');

indexHtml = indexHtml.replace(/<a href="#" class="btn btn-primary btn-large glow-effect">Apply For Loan Now<\/a>/g, '<a href="apply.html" class="btn btn-primary btn-large glow-effect">Apply For Loan Now</a>');
indexHtml = indexHtml.replace(/<a href="#" class="btn btn-secondary btn-large" style="border-color: rgba\(255,255,255,0\.3\); color: white; background: transparent;">Request Call Back<\/a>/g, '<a href="contact.html" class="btn btn-secondary btn-large" style="border-color: rgba(255,255,255,0.3); color: white; background: transparent;">Request Call Back</a>');

indexHtml = indexHtml.replace(/<a href="#" class="logo footer-logo">/g, '<a href="index.html" class="logo footer-logo">');
indexHtml = indexHtml.replace(/<li><a href="#">Loan Statement<\/a><\/li>/g, '<li><a href="statement.html">Loan Statement</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Customer Support<\/a><\/li>/g, '<li><a href="contact.html">Customer Support</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Grievance Redressal<\/a><\/li>/g, '<li><a href="grievance.html">Grievance Redressal</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Terms & Conditions<\/a><\/li>/g, '<li><a href="terms.html">Terms & Conditions</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Privacy Policy<\/a><\/li>/g, '<li><a href="privacy.html">Privacy Policy</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Disclaimer<\/a><\/li>/g, '<li><a href="disclaimer.html">Disclaimer</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Payment Terms<\/a><\/li>/g, '<li><a href="payment-terms.html">Payment Terms</a></li>');
indexHtml = indexHtml.replace(/<li><a href="#">Interest Rate Policy<\/a><\/li>/g, '<li><a href="interest-rate-policy.html">Interest Rate Policy</a></li>');

// Update top logo link
indexHtml = indexHtml.replace(/<a href="#" class="logo">/g, '<a href="index.html" class="logo">');

// Save the updated index.html
fs.writeFileSync('index.html', indexHtml, 'utf8');

// Extract Layout Sections
const headMatch = indexHtml.match(/[\s\S]*?(?=<!-- Top Bar -->)/);
const topBarMatch = indexHtml.match(/<!-- Top Bar -->[\s\S]*?(?=<!-- Navigation -->)/);
const navMatch = indexHtml.match(/<!-- Navigation -->[\s\S]*?(?=<!-- Hero Section -->)/);
const footerMatch = indexHtml.match(/<!-- Footer -->[\s\S]*?<\/html>/);

if (!headMatch || !topBarMatch || !navMatch || !footerMatch) {
    console.error("Could not match layout sections correctly.");
    process.exit(1);
}

for (const page of pages) {
    const pageHtml = `${headMatch[0]}
    ${topBarMatch[0]}
    ${navMatch[0]}
    
    <!-- Page Hero Section -->
    <header class="hero" style="padding: 10rem 0 6rem; text-align: center; min-height: 50vh; display: flex; align-items: center; background-color: var(--bg-light); overflow: hidden; position: relative;">
        <div class="hero-bg-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
        </div>
        <div class="container hero-container" style="grid-template-columns: 1fr;">
            <div class="hero-content" style="position: relative; z-index: 1;">
                <div class="badge" style="margin: 0 auto 1.5rem;">
                    <span class="badge-dot"></span> IndusFinance
                </div>
                <h1 style="font-size: 3.5rem; margin-bottom: 1.5rem; color: var(--secondary);">${page.title}</h1>
                <p style="font-size: 1.25rem; color: var(--text-muted); max-width: 600px; margin: 0 auto 2.5rem;">
                    Welcome to the ${page.title} page. This section will contain detailed information and forms specific to ${page.title.toLowerCase()}.
                </p>
                <div class="hero-actions" style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                    <a href="index.html" class="btn btn-secondary btn-large"><i class="fa-solid fa-arrow-left"></i> Back to Home</a>
                    <a href="apply.html" class="btn btn-primary btn-large glow-effect">Apply Now <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    </header>

    ${footerMatch[0]}`;
    
    fs.writeFileSync(`${page.name}.html`, pageHtml, 'utf8');
}

console.log('Pages generated successfully!');
