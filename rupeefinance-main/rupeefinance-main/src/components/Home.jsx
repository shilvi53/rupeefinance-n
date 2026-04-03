import React from 'react';
import { Carousel } from 'react-bootstrap';
import './Home.css';
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faGlobe, faHome, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Home = () => {
  const [loanAmount, setLoanAmount] = useState(100);
  const [interestRate, setInterestRate] = useState(5);
  const [tenure, setTenure] = useState(12);
  const [totalAmount, setTotalAmount] = useState(0);
  const [monthlyEMI, setMonthlyEMI] = useState(0);

  const calculateEMI = () => {
    const monthlyRate = interestRate / 12 / 100; // Monthly interest rate
    if (tenure <= 0 || loanAmount <= 0 || interestRate <= 0) {
      alert("Please enter valid values.");
      return;
    }

    // EMI Calculation Formula
    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1);
    const totalPayable = emi * tenure;

    setMonthlyEMI(emi.toFixed(2));
    setTotalAmount(totalPayable.toFixed(2));
};
    return (
        <>
        {/* Start the Carousel Section */}
        <Carousel className='crosel'>
            <Carousel.Item>
                <img
                    className="d-block w-100 "
                    src="/slide.jpg"
                    alt="First slide"
                />
                <Carousel.Caption>

                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/slide4.jpg"
                    alt="Second slide"
                />
                <Carousel.Caption>
                    
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/slide2.jpg"
                    alt="Third slide"
                />
                <Carousel.Caption>
                    
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/slide3.jpg"
                    alt="Fourth slide"
                />
                <Carousel.Caption>
                   
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/slide5.jpg"
                    alt="Fifth slide"
                />
                <Carousel.Caption>
                    
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>

        {/* Start the main section */}
        <main className='container-fluid mt-2'>
                <div className="container-fluid">
                    <div className="row">
                        <div className="gold col-md-4">
                            <div className="card">
                                <img src="https://media.istockphoto.com/id/1277517088/photo/fancy-designer-antique-golden-bracelets-for-woman-fashion.jpg?s=612x612&w=0&k=20&c=n49O0S5rIgzxJX5bU1YjwRHfou0DYPcmsv-N5JAAM14=" className="card-img-top" alt="Gold Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Gold Loan</h5>
                                    <p className="card-text">Flexible gold financing with a hassle-free process. We also provide top-up and refinancing options with minimal paperwork.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="utility col-md-4">
                            <div className="card">
                                <img src="https://www.mahindrafinance.com/wp-content/uploads/2023/06/utility-vehicle-loan-img-n.png" className="card-img-top" alt="Utility Vehicle Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Utility Vehicle Loan</h5>
                                    <p className="card-text">Scale your operations with our tailor-made loans to purchase utility vehicles with fast processing time and attractive interest rates.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="home col-md-4">
                            <div className="card">
                                <img src="https://www.mahindrafinance.com/wp-content/uploads/2023/06/home-loan-img-post-02.png" className="card-img-top" alt="Home Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Home Loan</h5>
                                    <p className="card-text"> We offer competitive interest rates, minimal paperwork, and dedicated support to make your home buying experience seamless.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="car col-md-4">
                            <div className="card">
                                <img src="https://www.mahindrafinance.com/wp-content/uploads/2023/06/car-loan-img-02.png" className="card-img-top" alt="Car Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Car Loan</h5>
                                    <p className="card-text">Enjoy up to 100% financing for your dream car with minimal documentation, affordable EMIs, and funding for insurance and accessories.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="personal col-md-4">
                            <div className="card">
                                <img src="https://www.mahindrafinance.com/wp-content/uploads/2023/06/personal-loan-banner-post.png" className="card-img-top" alt="Personal Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Personal Loan</h5>
                                    <p className="card-text">Rupee Finance Customers & it's Group Employees can avail instant personal loans with minimum documentation and flexible EMIs.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="three col-md-4">
                            <div className="card">
                                <img src="https://www.mahindrafinance.com/wp-content/uploads/2023/06/three-wheeler-loan-post.png" className="card-img-top" alt="Three wheeler Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Three-Wheeler Loan</h5>
                                    <p className="card-text">Get your three wheeler loan sanctioned quickly, with easy documentation and avail flexible repayment options.</p>
                                    <Link to="/login" className="btn btn-warning">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        
                        <div className="three col-md-4">
                            <div className="card">
                                <img src="/mob.jpg" className="card-img-top" alt="Three wheeler Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Smartphone</h5>
                                    <p className="card-text">Price: 14999/-</p>
                                    <Link to="/login" className="btn btn-success rounded-pill">BUY NOW</Link>
                                    <Link to="/login" className="btn btn-link text-danger">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>

                        <div className="three col-md-4">
                            <div className="card">
                                <img src="/lap.jpg" className="card-img-top" alt="Three wheeler Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Laptops</h5>
                                    <p className="card-text">Price: 14999/-</p>
                                    <Link to="/login" className="btn btn-success rounded-pill">BUY NOW</Link>
                                    <Link to="/login" className="btn btn-link text-danger">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>

                        <div className="three col-md-4">
                            <div className="card">
                                <img src="/ref.jpg" className="card-img-top" alt="Three wheeler Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Refrigerator</h5>
                                    <p className="card-text">Price: 14999/-</p>
                                    <Link to="/login" className="btn btn-success rounded-pill">BUY NOW</Link>
                                    <Link to="/login" className="btn btn-link text-danger">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* start the Calculator section */}
                <div className="container my-4">
      <div className="card">
        <div className="card-header text-center bg-primary text-white">
          <h4>Loan EMI Calculator</h4>
        </div>
        <div className="card-body">
          <form>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="loanType" className="form-label">
                  Loan Type
                </label>
                <select id="loanType" className="form-select">
                  <option defaultValue>Digital Lending Partners</option>
                  <option>Car Loan</option>
                  <option>Home Loan</option>
                  <option>Personal Loan</option>
                  <option>Gold Loans</option>
                  <option>Other Loans</option>
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="loanAmount" className="form-label">
                  Loan Amount
                </label>
                <input
                  type="number"
                  id="loanAmount"
                  className="form-control"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseFloat(e.target.value))}
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="interestRate" className="form-label">
                  Rate of Interest (%)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="interestRate"
                  className="form-control"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="tenure" className="form-label">
                  Tenure (Months)
                </label>
                <input
                  type="number"
                  id="tenure"
                  className="form-control"
                  value={tenure}
                  onChange={(e) => setTenure(parseInt(e.target.value))}
                />
              </div>
            </div>
            <div className="d-grid gap-2">
              <button
                type="button"
                className="btn btn-danger"
                onClick={calculateEMI}
              >
                Calculate EMI
              </button>
            </div>
          </form>
          <hr />
          <div>
          <img src="/cal3.jpg" className='calculator-image1' alt='images'/>
            <h5>Results:</h5>
            <p>
              <strong>Total Amount Payable:</strong> ₹{totalAmount}
            </p>
            <p>
              <strong>Monthly EMI:</strong> ₹{monthlyEMI}
            </p>
          </div>
        </div>
      </div>
    </div>
    </main>

    {/* start the image section */}

    <div className="position-relative">
    <img src="/img2.jpg" alt="images" className="d-block w-100"/>
    <div className="d-flex flex-column position-absolute bottom-0 start-0 m-2 m-md-5">
        <Link to="/feedback" className="btn btn-warning mb-2 rounded-pill text-nowrap">
            Give Your Feedback <FontAwesomeIcon icon={faArrowRight} />
        </Link>
        <Link to="/founder" className="btn btn-light rounded-pill text-nowrap">
            Our Founder <FontAwesomeIcon icon={faArrowRight} />
        </Link>
    </div>
</div>

    {/* start why Choose section */}

    <div className=" bg-secondary text-white py-5 d-block">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1>Why Choose Rupee Finance</h1>
            <p>
              Recognized as one of the best Non-Banking Financial Institutions in India, we have been committed to being a positive change agent <br></br> catering to the financial needs of millions in rural and semi-urban India for the past years.
            </p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="ref col-md-4">
            <div className="feature-card bg-white text-dark rounded p-3 h-100">
              <h4>We're quick</h4>
              <FontAwesomeIcon icon={faClock} className="icon" size="3x" />
              <p>
                Our financing processes are designed to disburse funds with minimal paperwork and a quick turnaround.
              </p>
            </div>
          </div>

          <div className="ref col-md-4">
            <div className="feature-card bg-white text-dark rounded p-3 h-100">
              <h4>We're convenient</h4>
              <FontAwesomeIcon icon={faGlobe} className="icon" size="3x" />
              <p>
                Our mobile app ensures you can manage your loans, payments, and investments anywhere, anytime.
              </p>
            </div>
          </div>

          <div className="ref col-md-4">
            <div className="feature-card bg-white text-dark rounded p-3 h-100">
              <h4>We're next door</h4>
              <FontAwesomeIcon icon={faHome} className="icon" size="3x" />
              <p>
                With a network of 1386+ branches and door-to-door services across India, we are always by your side.
              </p>
            </div>
          </div>
        </div>

        <div className="row mt-5 text-center">
          <div className="col-md-3">
            <h2>10Mn+</h2>
            <p>Customers Served</p>
          </div>
          <div className="col-md-2">
            <h2>380K+</h2>
            <p>Villages Covered</p>
          </div>
          <div className="col-md-2">
            <h2>7K+</h2>
            <p>Towns Covered</p>
          </div>
          <div className="col-md-3">
            <h2>1369+</h2>
            <p>Branches in India</p>
          </div>
          <div className="col-md-2">
            <h2>30+</h2>
            <p>Years Rich Legacy</p>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12 text-center">
            <Link to="/contact-us" className="btn btn-warning fw-bold rounded-pill px-4">
              Discover Rupee Finance <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      </div>
      </div>
       
         {/* Start the footer section */}

         <footer className="bg-dark text-white py-4">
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

export default Home;
