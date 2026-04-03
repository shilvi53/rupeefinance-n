// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home'; // Create dummy components
import FinancialPlans from './components/FinancialPlans'
import InvestmentPlans from './components/InvestmentPlans'
import Insurance from './components/Insurance'
import Loans from './components/Loans'
import Card from './components/Card'
import BecomeAPartner from './components/BecomeAPartner'
import Blogs from './components/Blogs'
import ContactUs from './components/ContactUs'
import Register from './components/Register'
import Login from './components/Login'
import Feedback from './components/Feedback';
import Founder from './components/Foundr';
import LoanForm from './components/Loansform';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/financial-plans" element={<FinancialPlans />} />
        <Route path="/investment-plans" element={<InvestmentPlans />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/loans" element={<Loans />} />
        <Route path="/card" element={<Card />} />
        <Route path="/become-a-partner" element={<BecomeAPartner />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/feedback' element={<Feedback/>}/>
        <Route path='/founder' element={<Founder/>}/>
        <Route path='/loansform' element={<LoanForm/>}/>
      </Routes>
    </Router>
  );
}

export default App;