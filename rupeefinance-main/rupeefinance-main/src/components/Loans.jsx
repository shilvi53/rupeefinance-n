import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function LoansPage() {
  return (
    <div className="container-fluid p-0 " style={{ marginTop: '85px'}}>
      {/* Hero Section */}
      <section className="hero bg-primary text-white text-center py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <h1 className="display-4">Find the Perfect Loan for You</h1>
              <p className="lead">
                Explore our flexible loan options and achieve your financial goals.
              </p>
              <Link to="/loansform" className="btn btn-warning btn-lg rounded-pill">Apply Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Options Section */}
      <section className="loan-options py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2>Our Loan Products</h2>
              <p className="lead">Choose from a variety of loan types tailored to your needs.</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Personal Loans</h5>
                  <p className="card-text">
                    For any personal need, with competitive interest rates and flexible terms.
                  </p>
                  <Link to="/login" className="btn btn-primary">Learn More</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Home Loans</h5>
                  <p className="card-text">
                    Make your dream home a reality with our affordable home loan options.
                  </p>
                  <Link to="/login" className="btn btn-primary">Learn More</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Business Loans</h5>
                  <p className="card-text">
                    Grow your business with our tailored loan solutions for entrepreneurs.
                  </p>
                  <Link to="/login" className="btn btn-primary">Learn More</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interest Rates Section */}
      <section className="interest-rates bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2>Competitive Interest Rates</h2>
              <p className="lead">See how our rates compare and save money on your loan.</p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-6 offset-md-3">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Loan Type</th>
                    <th>Interest Rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Personal Loan</td>
                    <td>6.99% - 14.99%</td>
                  </tr>
                  <tr>
                    <td>Home Loan</td>
                    <td>3.5% - 7%</td>
                  </tr>
                  <tr>
                    <td>Business Loan</td>
                    <td>7.5% - 15.5%</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-muted">Rates are subject to change based on credit score and other factors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta bg-success text-white text-center py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <h2>Ready to Apply?</h2>
              <p className="lead">
                Get started with your loan application today and secure your financial future.
              </p>
              <Link to="/loansform" className="btn btn-light btn-lg rounded-pill">Apply Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default LoansPage;