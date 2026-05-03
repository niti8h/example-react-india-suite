import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ReactIndiaSuiteProvider } from 'react-india-suite'
import PaymentPage from './upiExample'
import IFSCExample from './ifscExample'
import AadhaarExample from './aadhaarExample'
import ValidateAadhaarExample from './validateAadhaarExample'
import ValidatePanExample from './validatePanExample'
import PostalCodeExample from './postalCodeExample'
import FormatCurrencyExample from './formatCurrencyExample'
import IndianStatesExample from './indianStatesExample'
import NumberToWordsExample from './numberToWordsExample'

const Home = () => {
  const buttonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px 20px',
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    textDecoration: 'none',
    textAlign: 'center',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.1s',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '40px', backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ margin: '0 0 8px', fontSize: '28px', color: '#1a1a1a' }}>React India Suite</h1>
        <p style={{ margin: 0, color: '#666', fontSize: '16px' }}>Select an example to explore</p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <Link to="/aadhaar-qr" style={buttonStyle}>Aadhaar QR Decoder</Link>
        <Link to="/aadhaar-validate" style={buttonStyle}>Validate Aadhaar Syntax</Link>
        <Link to="/pan-validate" style={buttonStyle}>Validate PAN Number</Link>
        <Link to="/postal-code" style={buttonStyle}>Search Postal Code</Link>
        <Link to="/ifsc" style={buttonStyle}>IFSC Bank Details</Link>
        <Link to="/upi" style={buttonStyle}>UPI Payment Checkout</Link>
        <Link to="/format-currency" style={buttonStyle}>Format Currency (Lakhs/Crores)</Link>
        <Link to="/indian-states" style={buttonStyle}>Indian States & Districts</Link>
        <Link to="/number-to-words" style={buttonStyle}>Number to Indian Words</Link>
      </div>
    </div>
  );
};

const Layout = ({ children }) => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f7fa', padding: '20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '20px', color: '#0052cc', textDecoration: 'none', fontWeight: '600', fontSize: '15px', padding: '8px 16px', backgroundColor: '#e6f0ff', borderRadius: '20px' }}>
          ← Back to Menu
        </Link>
        {children}
      </div>
    </div>
  );
};

function App() {
  return (
    <ReactIndiaSuiteProvider>
      <Router>
        <Routes>
          <Route path="/" element={<div style={{ minHeight: '100vh', backgroundColor: '#f5f7fa', padding: '20px' }}><Home /></div>} />
          <Route path="/aadhaar-qr" element={<Layout><AadhaarExample /></Layout>} />
          <Route path="/aadhaar-validate" element={<Layout><ValidateAadhaarExample /></Layout>} />
          <Route path="/pan-validate" element={<Layout><ValidatePanExample /></Layout>} />
          <Route path="/postal-code" element={<Layout><PostalCodeExample /></Layout>} />
          <Route path="/ifsc" element={<Layout><IFSCExample /></Layout>} />
          <Route path="/upi" element={<Layout><PaymentPage /></Layout>} />
          <Route path="/format-currency" element={<Layout><FormatCurrencyExample /></Layout>} />
          <Route path="/indian-states" element={<Layout><IndianStatesExample /></Layout>} />
          <Route path="/number-to-words" element={<Layout><NumberToWordsExample /></Layout>} />
        </Routes>
      </Router>
    </ReactIndiaSuiteProvider>
  )
}

export default App
