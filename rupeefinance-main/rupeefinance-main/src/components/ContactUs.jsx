import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function AboutUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // Replace with your form submission logic
    alert('Form submitted! Check console for data.');
  };

  return (
    <>
    <div className="container"style={{ marginTop: '85px' }}>
      <h1 className="text-center text-danger mb-4">About Us</h1>

      <div className="row">
        <div className="col-md-12">
          <img src={"/company.jpg"} className="img-fluid rounded mb-4" alt="Company" />

          <p className="lead">
            Welcome to Rupee Finance, your trusted partner in navigating the complex world of finance.
          </p>

          <p>
            At Rupee Finance, we believe that everyone deserves access to clear, reliable, and actionable financial information. Our mission is to empower individuals and businesses to make informed financial decisions, achieve their goals, and build a secure financial future.
          </p>

          <h2 className='text-primary'>Our Story</h2>
          <p>
            Rupee Finance was founded in 2025 by a team of experienced financial professionals who recognized the need for a comprehensive and user-friendly platform. We started with a vision to simplify financial concepts and provide valuable resources to our community.
          </p>

          <div className="text-center mb-4">
            <img src={"/value.jpg"} className="img-fluid rounded" alt="Our Values" />
          </div>

          <h2 className='text-primary'>Our Values</h2>
          <ul>
            <li><strong>Integrity:</strong> We uphold the highest ethical standards in all our interactions.</li>
            <li><strong>Transparency:</strong> We provide clear and honest information to our users.</li>
            <li><strong>Innovation:</strong> We continuously seek new ways to improve our services and deliver value.</li>
            <li><strong>Community:</strong> We are committed to building a supportive and inclusive community.</li>
          </ul>

          <div className="text-center mb-4">
            <img src={"/team.jpg"} className="img-fluid rounded" alt="Our Team" />
          </div>

          <h2 className='text-primary'>Our Team</h2>
          <p>
            Our team consists of experienced financial advisors, analysts, and technology experts who are passionate about helping you succeed. We are dedicated to providing personalized support and guidance to meet your unique needs.
          </p>

          <h2 className='text-primary' >Contact Us</h2>
          <p>
            Have questions or need assistance? Feel free to contact us at <a href="/login">rupeefinanceinfo@gmail.com</a> or call us at +91 7762034687.
          </p>

          {/* Get in Touch Form */}
          <h2 className="mt-4 text-primary">Get in Touch</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary rounded-pill">Submit</button>
            <button type="cancel" className="btn btn-danger rounded-pill" style={{ marginLeft: '50px' }}>Cancel</button>
          </form>
        </div>
      </div>
    </div>
    <footer className="bg-dark text-white py-4 mt-3">
         <div className="container text-center">
             <div className="row">
                 <div className=" col">
                     <h5>SERVICES</h5>
                     <ul className="list-unstyled">
                         <li><Link to="/login" className="text-white text-decoration-none">Gold Loan</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Housing Finance</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Personal Loan</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Insurance</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Vehicle Loan</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Micro Finance</Link></li>
                     </ul>
                 </div>
                 <div className="col-md-3 ">
                     <h5>TOOLS & CALCULATOR</h5>
                     <ul className="list-unstyled">
                         <li><Link to="/login" className="text-white text-decoration-none">EMI Calculator</Link></li>
                         <li><Link to="/login" className="text-white text-decoration-none">Personal Lone Calculator</Link></li>
                         <li><a href="/login" className="text-white text-decoration-none">Gold Lone Calculator</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Mutual Fund Calculator</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">CIBIL Score</a></li>
                     </ul>
                 </div>
                 <div className="col">
                     <h5>CORPORATE</h5>
                     <ul className="list-unstyled">
                         <li><Link to="/contact-us" className="text-white text-decoration-none">About Us</Link></li>
                         <li><Link to="/founder" className="text-white text-decoration-none">Our Directors</Link></li>
                         <li><a href="/login" className="text-white text-decoration-none">New Generation</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Corporate Ethos</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Subsidiary</a></li>
                     </ul>
                 </div>
                 <div className="col-md-3">
                     <h5>CUSTOMER SERVICE</h5>
                     <ul className="list-unstyled">
                         <li><a href="/login" className="text-white text-decoration-none">Customer Service</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Special Notice to Customer</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">CKYCR Awareness</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Querries</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Feedback</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Complaints</a></li>
                     </ul>
                 </div>
                 <div className="col-md-2">
                     <h5>INVESTORS</h5>
                     <ul className="list-unstyled">
                         <li><a href="/login" className="text-white text-decoration-none">Annual Reports</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Financial Reports</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Share Price </a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Investor Presentation </a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Board Committees</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Board Meeting</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Corporate Governance</a></li>
                     </ul>
                 </div>
                 <div className="col">
                     <h5>MEDIA</h5>
                     <ul className="list-unstyled">
                         <li><a href="/login" className="text-white text-decoration-none">Video Gallery</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Image Gallery</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Award & Recognition</a></li>
                         <li><a href="/login" className="text-white text-decoration-none">Unique & Amazing Facts</a></li>
                     </ul>
                 </div>
             </div>
             <hr></hr>
             <div className="text-center mt-4">
                 <h6>Follow us</h6>
                 <div className="d-flex justify-content-center">
                     <a href="https://www.facebook.com/" className="text-white me-3"><i className="fab fa-facebook"></i> Facebook</a>
                     <a href="https://x.com/?lang=en" className="text-white me-3"><i className="fab fa-twitter"></i> Twitter</a>
                     <a href="https://www.instagram.com/accounts/login/?hl=en" className="text-white me-3"><i className="fab fa-instagram"></i> Instagram</a>
                     <a href="https://www.youtube.com/" className="text-white"><i className="fab fa-youtube"></i> YouTube</a>
                 </div>
             </div>
             <div className="text-center mt-3">
                <p>&copy; 2025 Rupee Finance. All rights reserved.</p>

             </div>
         </div>
     </footer>
</>
  );
}

export default AboutUs;