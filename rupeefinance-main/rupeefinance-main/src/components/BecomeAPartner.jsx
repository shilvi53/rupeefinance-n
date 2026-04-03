import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function PartnerPage() {
  return (
    <>
    <div className="container" style={{ marginTop: '85px'}}>
      <h1 className="text-center text-primary mb-4">Become Our Partner</h1>

      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-md-8 offset-md-2 text-center">
          <img
            src="/partner.jpg" // Replace with your banner image
            className="img-fluid rounded mb-3"
            alt="Partner Banner"
          />
          <p className="lead">
            Join our network of trusted partners and grow your business. We offer a range of opportunities to collaborate and succeed together.
          </p>
          <Link to={'/login'} className="btn btn-warning btn-lg rounded-pill">Apply Now</Link>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h2 className='text-danger'>Partner Benefits</h2>
          <p className="lead">Discover the advantages of partnering with us.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <img
              src="/benifit.jpg" // Replace with your benefit image
              className="card-img-top"
              alt="Benefit 1"
            />
            <div className="card-body">
              <h5 className="card-title">Increased Exposure</h5>
              <p className="card-text">Reach a wider audience through our marketing channels.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <img
              src="/benifit.jpg" // Replace with your benefit image
              className="card-img-top"
              alt="Benefit 2"
            />
            <div className="card-body">
              <h5 className="card-title">Dedicated Support</h5>
              <p className="card-text">Receive personalized assistance from our partner team.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <img
              src="/benifit.jpg" 
              className="card-img-top"
              alt="Benefit 3"
            />
            <div className="card-body">
              <h5 className="card-title">Revenue Sharing</h5>
              <p className="card-text">Earn competitive commissions and revenue shares.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="row mb-5">
        <div className="col-12 text-center text-primary">
          <h2>What Our Partners Say</h2>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <blockquote className="blockquote">
                <p className="mb-0">"Partnering with this company has significantly boosted our business growth. Their support is exceptional!"</p>
                <footer className="blockquote-footer mt-1">Abhimanyu Kumar, CEO</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="row mt-5">
        <div className="col-md-8 offset-md-2 text-center">
          <h2 className='text-danger'>Ready to Become a Partner?</h2>
          <p className="lead">Take the first step towards a successful partnership.</p>
          <Link to={'/login'} className="btn btn-success btn-lg rounded-pill">Join Our Network</Link>
        </div>
      </div>
    </div>
    <footer className="bg-dark text-white text-center py-3 mt-5">
    <div className="container">
      <p>&copy; {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
    </div>
  </footer>
  </>
  );
}

export default PartnerPage;