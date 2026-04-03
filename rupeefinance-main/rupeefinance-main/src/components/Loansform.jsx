import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function LoanForm() {
  const [formData, setFormData] = useState({
    loanType: 'personal',
    amount: '',
    duration: '',
    creditScore: '',
    income: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Form submitted! Check console for data.');
  };

  const handleReset = () => {
    setFormData({
      loanType: 'personal',
      amount: '',
      duration: '',
      creditScore: '',
      income: '',
    });
  };

  const handleCancel = () => {
    alert('Form cancelled!');
  };

  return (
    <>
    <div className="container" style={{ marginTop: '85px' }}>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h4>Loan Application Form</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="loanType" className="form-label">
                    Loan Type
                  </label>
                  <select
                    className="form-select"
                    id="loanType"
                    name="loanType"
                    value={formData.loanType}
                    onChange={handleChange}
                  >
                    <option value="personal">Personal Loan</option>
                    <option value="home">Home Loan</option>
                    <option value="business">Business Loan</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">
                    Loan Amount
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="duration" className="form-label">
                    Loan Duration (Months)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="creditScore" className="form-label">
                    Credit Score
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="creditScore"
                    name="creditScore"
                    value={formData.creditScore}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="income" className="form-label">
                    Annual Income
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="income"
                    name="income"
                    value={formData.income}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="d-flex justify-content-around">
                  <button type="submit" className="btn btn-primary rounded-pill">
                    Submit Application
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary rounded-pill"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger rounded-pill"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    <footer className="bg-dark text-center py-3 mt-4">
    <div className="container">
      <p>&copy; {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
    </div>
  </footer>
  </>
  );
}

export default LoanForm;