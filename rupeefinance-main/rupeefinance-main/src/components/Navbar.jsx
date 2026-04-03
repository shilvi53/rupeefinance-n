import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const CustomNavbar = () => {
  return (
    <>
    <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src="/brand.png" alt="YourLogo" className="brandlogo" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarToggler"
          aria-controls="navbarToggler"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarToggler">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/financial-plans">
                Financial Plans
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/investment-plans">
                Investment Plans
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/insurance">
                Insurance
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/loans">
                Loans
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/card">
                Card
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/become-a-partner">
                Become a Partner
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/blogs">
                Blogs
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact-us">
                Contact Us
              </Link>
            </li>
          </ul>
          <div className="d-flex">
            <div className="nav-reg me-2">
              <Link className="btn btn-warning rounded-pill" to="/register">
                Register
              </Link>
            </div>
            <div className="nav-login">
              <Link className="btn btn-outline-primary rounded-pill" to="/login">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div class="wapp">
      <a target='blank' href="https://api.whatsapp.com/send/?phone=918294667931&text&type=phone_number&app_absent=0" className=" app text-success"><i className="fab fa-whatsapp"></i></a>
      </div>
    </nav>
    
    </>
  );
};

export default CustomNavbar;