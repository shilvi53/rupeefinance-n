import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function CardPage() {
  return (
    <>
    <div className="container" style={{ marginTop: '85px'}}>
      <h1 className="text-center text-primary mb-4">Debit & Credit Cards</h1>

      <div className="row">
        {/* Debit Card Section */}
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <img
              src="/debit.jpg" 
              className="card-img-top"
              alt="Debit Card"
            />
            <div className="card-body">
              <h5 className="card-title">Debit Card</h5>
              <p className="card-text">
                Access your funds directly from your checking account. Perfect for everyday purchases and ATM withdrawals.
              </p>
              <ul className="list-unstyled">
                <li>Instant access to funds</li>
                <li>No interest charges</li>
                <li>Secure online and in-store transactions</li>
              </ul>
              <Link to={'/login'} className="btn btn-primary rounded-pill">Learn More</Link>
            </div>
          </div>
        </div>

        {/* Credit Card Section */}
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <img
              src="/credit.jpg" 
              className="card-img-top"
              alt="Credit Card"
            />
            <div className="card-body">
              <h5 className="card-title">Credit Card</h5>
              <p className="card-text">
                Build your credit and enjoy flexible payment options. Ideal for larger purchases and emergency expenses.
              </p>
              <ul className="list-unstyled">
                <li>Build credit history</li>
                <li>Rewards and cashback options</li>
                <li>Flexible payment terms</li>
              </ul>
              <Link to={"/login"} className="btn btn-success rounded-pill">Apply Now</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information Section */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Important Information</h5>
              <p className="card-text">
                Please review our terms and conditions for complete details regarding our debit and credit card offerings.
              </p>
              <Link to="/login" className="btn btn-link">Terms and Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <footer className="bg-dark text-center text-white py-3 mt-4">
    <div className="container">
      <p>&copy; {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
    </div>
  </footer>
  </>
  );
}

export default CardPage;