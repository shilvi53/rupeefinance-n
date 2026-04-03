import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const FinancialPlan = () => {
    const [salary, setSalary] = useState('');
    const [investments, setInvestments] = useState('');
    const [otherIncome, setOtherIncome] = useState('');
    const [housing, setHousing] = useState('');
    const [utilities, setUtilities] = useState('');
    const [food, setFood] = useState('');
    const [transportation, setTransportation] = useState('');
    const [otherExpenses, setOtherExpenses] = useState('');

    const [totalIncome, setTotalIncome] = useState(0);
    const [totalExpenses, setTotalExpenses] = useState(0);
    const [netIncome, setNetIncome] = useState(0);

    const [showIncomeSummary, setShowIncomeSummary] = useState(false);
    const [showExpensesSummary, setShowExpensesSummary] = useState(false);


    const calculateIncome = () => {
        const salaryValue = parseFloat(salary) || 0;
        const investmentsValue = parseFloat(investments) || 0;
        const otherIncomeValue = parseFloat(otherIncome) || 0;

        const newTotalIncome = salaryValue + investmentsValue + otherIncomeValue;
        setTotalIncome(newTotalIncome);
        setShowIncomeSummary(true);

    };

    const calculateExpenses = () => {
        const housingValue = parseFloat(housing) || 0;
        const utilitiesValue = parseFloat(utilities) || 0;
        const foodValue = parseFloat(food) || 0;
        const transportationValue = parseFloat(transportation) || 0;
        const otherExpensesValue = parseFloat(otherExpenses) || 0;

        const newTotalExpenses = housingValue + utilitiesValue + foodValue + transportationValue + otherExpensesValue;
        setTotalExpenses(newTotalExpenses);
        setShowExpensesSummary(true);
    };

    useEffect(() => {
      // Recalculate net income whenever total income or total expenses change
      setNetIncome(totalIncome - totalExpenses);
    }, [totalIncome, totalExpenses]);


    return (
      <>
      <div className='container-fluid text-center text-white bg-primary py-2'style={{ marginTop: '85px' }}>
        <h1>Our Fanincial Plans</h1>
      </div>
      <main className='container-fluid'>
      <div className="container-fluid">
                    <div className="row">
                        <div className="gold col-md-4">
                            <div className="card">
                                <img src="/plan.jpg" className="card-img-top" alt="Gold Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Debt management plan</h5>
                                    <p className="card-text">Debt management plan. If you have debt outside of a mortgage, it's important to come up with a clear plan for paying it off so that you can keep the ...</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="utility col-md-4">
                            <div className="card">
                                <img src="/plan2.jpg" className="card-img-top" alt="Utility Vehicle Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Retirement plan</h5>
                                    <p className="card-text">retirement plan should identify your current retirement assets and how those assets are held.Getting a better understanding of what</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="home col-md-4">
                            <div className="card">
                                <img src="/plan3.jpg" className="card-img-top" alt="Home Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Tax Planning</h5>
                                    <p className="card-text">  It inculcates organising your finances to minimise your tax burden. Tax planning aims to optimise your finances by taking advantage of tax ...</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="car col-md-4">
                            <div className="card">
                                <img src="/plan4.jpg" className="card-img-top" alt="Car Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Assets and liabilities</h5>
                                    <p className="card-text">Both of these elements are part of your balance sheet. Assets are what your company owns, including current and long-term assets.</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="personal col-md-4">
                            <div className="card">
                                <img src="/plan5.jpg" className="card-img-top" alt="Personal Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Cash flow projection</h5>
                                    <p className="card-text">You should be able to predict your cash flow on a monthly, quarterly and annual basis. Projecting cash flow for the entire year allows ...</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                        <div className="three col-md-4">
                            <div className="card">
                                <img src="/plan6.jpg" className="card-img-top" alt="Three wheeler Loan" /> {/* Replace with actual path */}
                                <div className="card-body">
                                    <h5 className="card-title">Personnel plan</h5>
                                    <p className="card-text"> A business needs the right people to meet its goals and maintain a healthy cash flow. A personnel plan looks at existing positions, helps ...</p>
                                    <Link to="/login" className="btn btn-danger">APPLY NOW</Link>
                                    <Link to="/login" className="btn btn-link">KNOW MORE</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        <div className="container">
            <h1 className='text-primary'>Calculate & Invest</h1>
            <p className="lead">Create a personalized financial plan to achieve your goals.</p>

            <div className="card">
                <div className="card-header bg-secondary">Income</div>
                <div className="card-body">
                    <div className="section-heading">Sources of Income</div>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="salary" className="form-label">Salary:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="salary"
                                    placeholder="Enter your salary"
                                    value={salary}
                                    onChange={(e) => setSalary(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="investments" className="form-label">Investments:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="investments"
                                    placeholder="Enter investment income"
                                    value={investments}
                                    onChange={(e) => setInvestments(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="otherIncome" className="form-label">Other Income:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="otherIncome"
                                    placeholder="Enter other income"
                                    value={otherIncome}
                                    onChange={(e) => setOtherIncome(e.target.value)}
                                />
                            </div>
                        </div>
                        <button type="button" className="btn btn-primary" onClick={calculateIncome}>
                            Calculate Income
                        </button>

                        {showIncomeSummary && (
                            <div style={{ marginTop: '20px' }}>
                                <p>
                                    <strong>Total Income:</strong> ${totalIncome.toFixed(2)}
                                </p>
                            </div>
                        )}
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-header bg-secondary">Expenses</div>
                <div className="card-body">
                    <div className="section-heading">Monthly Expenses</div>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="housing" className="form-label">Housing:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="housing"
                                    placeholder="Rent/Mortgage"
                                    value={housing}
                                    onChange={(e) => setHousing(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="utilities" className="form-label">Utilities:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="utilities"
                                    placeholder="Electricity, Water, etc."
                                    value={utilities}
                                    onChange={(e) => setUtilities(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="food" className="form-label">Food:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="food"
                                    placeholder="Groceries, Dining Out"
                                    value={food}
                                    onChange={(e) => setFood(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="transportation" className="form-label">Transportation:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="transportation"
                                    placeholder="Car, Public Transit"
                                    value={transportation}
                                    onChange={(e) => setTransportation(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="otherExpenses" className="form-label">Other Expenses:</label>
                            <div className="input-group">
                                <span className="input-group-text">$</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    id="otherExpenses"
                                    placeholder="Enter other expenses"
                                    value={otherExpenses}
                                    onChange={(e) => setOtherExpenses(e.target.value)}
                                />
                            </div>
                        </div>
                        <button type="button" className="btn btn-primary" onClick={calculateExpenses}>
                            Calculate Expenses
                        </button>
                        {showExpensesSummary && (
                            <div style={{ marginTop: '20px' }}>
                                <p>
                                    <strong>Total Expenses:</strong> ${totalExpenses.toFixed(2)}
                                </p>
                            </div>
                        )}
                    </form>
                </div>
            </div>

            <div className="card">
                <div className="card-header bg-secondary">Summary</div>
                <div className="card-body">
                    <div className="section-heading">Financial Summary</div>
                    <p>
                        <strong>Total Income:</strong> ${totalIncome.toFixed(2)}
                    </p>
                    <p>
                        <strong>Total Expenses:</strong> ${totalExpenses.toFixed(2)}
                    </p>
                    <p>
                        <strong>Net Income:</strong> ${netIncome.toFixed(2)}
                    </p>
                </div>
            </div>
            <style jsx>{`
              .container {
                  margin-top: 30px;
              }

              .card {
                  margin-bottom: 20px;
                  border: none;
                  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
              }

              .card-header {
                  background-color: /login007bff;
                  color: white;
                  font-weight: bold;
                  padding: 15px;
                  border-bottom: none;
              }

              .card-body {
                  padding: 20px;
              }

              .section-heading {
                  font-size: 1.25rem;
                  font-weight: bold;
                  margin-bottom: 10px;
              }

              .form-label {
                  font-weight: bold;
              }

              .btn-primary {
                  background-color: /login007bff;
                  border-color: /login007bff;
              }

              .btn-primary:hover {
                  background-color: /login0056b3;
                  border-color: /login0056b3;
              }
            `}</style>
        </div>
    </main>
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
};

export default FinancialPlan;