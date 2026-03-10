import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GenericPage from './pages/GenericPage';

function App() {
  const pages = [
    { path: '/emi', title: 'EMI Calculator' },
    { path: '/insurance', title: 'Industrial Insurance' },
    { path: '/instant-emi', title: 'Instant EMI Approvals' },
    { path: '/investment', title: 'Investment Opportunities' },
    { path: '/offers', title: 'Special Offers' },
    { path: '/payments', title: 'Make Payments' },
    { path: '/services', title: 'Our Services' },
    { path: '/apply', title: 'Apply Now' },
    { path: '/contact', title: 'Contact Us / Call Back' },
    { path: '/heavy-machinery', title: 'Heavy Machinery Loans' },
    { path: '/medical-equipment', title: 'Medical Equipment Loans' },
    { path: '/it-infrastructure', title: 'IT Infrastructure Loans' },
    { path: '/construction-equipment', title: 'Construction Equipment Loans' },
    { path: '/customer-portal', title: 'Customer Portal' },
    { path: '/track-application', title: 'Track Application' },
    { path: '/statement', title: 'Loan Statement' },
    { path: '/grievance', title: 'Grievance Redressal' },
    { path: '/terms', title: 'Terms & Conditions' },
    { path: '/privacy', title: 'Privacy Policy' },
    { path: '/disclaimer', title: 'Disclaimer' },
    { path: '/payment-terms', title: 'Payment Terms' },
    { path: '/interest-rate-policy', title: 'Interest Rate Policy' },
    { path: '/business-loan-pradhan-mantri-mudra-yojana-scheme', title: 'Business Loan - PM Mudra Yojana Scheme' }
  ];

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {pages.map((page) => (
            <Route 
              key={page.path} 
              path={page.path} 
              element={<GenericPage title={page.title} />} 
            />
          ))}
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
