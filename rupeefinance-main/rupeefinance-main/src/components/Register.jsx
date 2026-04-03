import React, { useState, useEffect } from 'react';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendar, faEnvelope, faPhone, faLock, faCreditCard, faUniversity, faPiggyBank, faCode, faHome } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        dateOfBirth: '',
        emailId: '',
        phoneNo: '',
        username: '',
        password: '',
        confirmPassword: '',
        address: '',
        cardType: '',
        selectBank: '',
        savingsAccountNo: '',
        ifscCode: '',
    });

    const [errors, setErrors] = useState({});

    //Consolidated input change handler
    const inputsHandler = (e) => {
        const { name, value } = e.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));

        // Validate on change for better UX
        validateField(name, value);
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'name':
                if (!value) newErrors.name = 'Name is required';
                else delete newErrors.name;
                break;
            case 'dateOfBirth':
                if (!value) newErrors.dateOfBirth = 'Date of Birth is required';
                else delete newErrors.dateOfBirth;
                break;
            case 'emailId':
                if (!value) newErrors.emailId = 'Email is required';
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors.emailId = 'Invalid email format';
                else delete newErrors.emailId;
                break;
            case 'phoneNo':
                if (!value) newErrors.phoneNo = 'Phone number is required';
                else if (!/^\d{10}$/.test(value)) newErrors.phoneNo = 'Phone number must be 10 digits and contain only numbers';
                else delete newErrors.phoneNo;
                break;
            case 'username':
                if (!value) newErrors.username = 'Username is required';
                else delete newErrors.username;
                break;
            case 'password':
                if (!value) newErrors.password = 'Password is required';
                else delete newErrors.password;
                break;
            case 'confirmPassword':
                if (!value) newErrors.confirmPassword = 'Confirm Password is required';
                else if (value !== formData.password) newErrors.confirmPassword = 'Passwords do not match';
                else delete newErrors.confirmPassword;
                break;
            case 'address':
                if (!value) newErrors.address = 'Address is required';
                else delete newErrors.address;
                break;
            case 'cardType':
                if (!value) newErrors.cardType = 'Card Type is required';
                else delete newErrors.cardType;
                break;
            case 'selectBank':
                if (!value) newErrors.selectBank = 'Bank selection is required';
                else delete newErrors.selectBank;
                break;
            case 'savingsAccountNo':
                if (!value) newErrors.savingsAccountNo = 'Savings Account Number is required';
                else delete newErrors.savingsAccountNo;
                break;
            case 'ifscCode':
                if (!value) newErrors.ifscCode = 'IFSC Code is required';
                else delete newErrors.ifscCode;
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };


    const validateForm = () => {
        let newErrors = {};

        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of Birth is required';
        if (!formData.emailId) {
            newErrors.emailId = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailId)) {
            newErrors.emailId = 'Invalid email format';
        }
        if (!formData.phoneNo) newErrors.phoneNo = 'Phone number is required';
        else if (!/^\d{10}$/.test(formData.phoneNo)) {
            newErrors.phoneNo = 'Phone number must be 10 digits and contain only numbers';
        }
        if (!formData.username) newErrors.username = 'Username is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        if (!formData.address) newErrors.address = 'Address is required';
        if (!formData.cardType) newErrors.cardType = 'Card Type is required';
        if (!formData.selectBank) newErrors.selectBank = 'Bank selection is required';
        if (!formData.savingsAccountNo) newErrors.savingsAccountNo = 'Savings Account Number is required';
        if (!formData.ifscCode) newErrors.ifscCode = 'IFSC Code is required';

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0; // return true if valid
    };

    const onSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            axios
                .post("http://localhost:4000/user/Register", formData)
                .then((res) => {
                    console.log(res.data);
                    setFormData({
                        name: '',
                        dateOfBirth: '',
                        emailId: '',
                        phoneNo: '',
                        username: '',
                        password: '',
                        confirmPassword: '',
                        address: '',
                        cardType: '',
                        selectBank: '',
                        savingsAccountNo: '',
                        ifscCode: '',
                    });
                    setErrors({}); // Clear errors on successful submit
                })
                .catch(err => {
                    console.error("Error submitting form:", err);
                    // Handle the error appropriately, e.g., display an error message to the user
                });
        } else {
            console.log('Form has errors');
        }
    };

    const handleReset = () => {
        setFormData({
            name: '',
            dateOfBirth: '',
            emailId: '',
            phoneNo: '',
            username: '',
            password: '',
            confirmPassword: '',
            address: '',
            cardType: '',
            selectBank: '',
            savingsAccountNo: '',
            ifscCode: '',
        });
        setErrors({});
    };

    const handleCancel = () => {
        setFormData({
            name: '',
            dateOfBirth: '',
            emailId: '',
            phoneNo: '',
            username: '',
            password: '',
            confirmPassword: '',
            address: '',
            cardType: '',
            selectBank: '',
            savingsAccountNo: '',
            ifscCode: '',
        });
        setErrors({});
    }

    useEffect(() => { }, []);

    return (
        <div className="registration-container" style={{
            background: 'linear-gradient(to bottom,rgb(96, 183, 255),rgb(4, 0, 214))',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Roboto, sans-serif',
            padding: '20px'
        }}>
            {/* Move the style tag to the head or a separate CSS file */}
            <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

                .container {
                    background-color: rgba(224, 224, 224, 0.9);
                    border-radius: 15px;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                    padding: 30px;
                    max-width: 800px;
                    width: 100%;
                    animation: fadeIn 1s ease-out;
                    margin-top: 85px;
                }

                .animated-text {
                    animation: slideInDown 1s ease-out;
                    color:rgb(14, 0, 214);
                }

                .form-row {
                    animation: slideInRight 0.5s ease-out forwards;
                    opacity: 0;
                }

                .form-row:nth-child(even) {
                    animation-delay: 0.2s;
                }

                .form-row:nth-child(odd) {
                    animation-delay: 0.3s;
                }

                .button-row {
                    margin-top: 30px;
                    animation: slideInUp 0.7s ease-out;
                }

                .form-control,
                .form-select {
                    border-radius: 8px;
                    border-color: #ced4da;
                    transition: border-color 0.3s ease-in-out;
                }

                .form-control:focus,
                .form-select:focus {
                    border-color: #495057;
                    box-shadow: 0 0 0 0.2rem rgba(73, 80, 87, 0.25);
                }

                .form-label {
                    font-weight: 500;
                    color: #495057;
                    display: flex;
                    align-items: center;
                }

                .text-danger {
                    font-size: 0.85em;
                    margin-top: 5px;
                }

                .btn-primary,
                .btn-secondary,
                .btn-danger {
                    border-radius: 8px;
                    padding: 12px 20px;
                    font-weight: 500;
                    transition: transform 0.2s ease-in-out;
                }

                .btn-primary {
                    background-color: #007bff;
                    border-color: #007bff;
                }

                .btn-primary:hover {
                    background-color: #0069d9;
                    border-color: #0062cc;
                    transform: translateY(-2px);
                }

                .btn-secondary {
                    background-color: #6c757d;
                    border-color: #6c757d;
                }

                .btn-secondary:hover {
                    background-color: #5a6268;
                    border-color: #545b62;
                    transform: translateY(-2px);
                }

                .btn-danger {
                    background-color: #dc3545;
                    border-color: #dc3545;
                }

                .btn-danger:hover {
                    background-color: #c82333;
                    border-color: #bd2130;
                    transform: translateY(-2px);
                }

                /* Animations */
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes slideInDown {
                    from {
                        transform: translateY(-50px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }

                @keyframes slideInRight {
                    from {
                        transform: translateX(-50px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }

                @keyframes slideInUp {
                    from {
                        transform: translateY(50px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }

                /* Additional Styles */
                .me-2 {
                    margin-right: 0.5rem;
                }
                `}
            </style>

            <div className="container">
                <h2 className="text-center mb-4 animated-text">REGISTRATION FORM</h2>
                <form onSubmit={onSubmit} className="form-content">
                    <div className="mb-3 row form-row">
                        <label htmlFor="name" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faUser} className="me-2" />Name</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control" id="name" name="name" value={formData.name} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.name && <div className="text-danger">{errors.name}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="dateOfBirth" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faCalendar} className="me-2" />Date of Birth</label>
                        <div className="col-sm-9">
                            <input type="date" className="form-control" id="dateOfBirth" name="dateOfBirth" value={formData.dateOfBirth} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.dateOfBirth && <div className="text-danger">{errors.dateOfBirth}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="emailId" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faEnvelope} className="me-2" />Email ID</label>
                        <div className="col-sm-9">
                            <input type="email" className="form-control" id="emailId" name="emailId" value={formData.emailId} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.emailId && <div className="text-danger">{errors.emailId}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="phoneNo" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faPhone} className="me-2" />Phone No.</label>
                        <div className="col-sm-9">
                            <input type="tel" className="form-control" id="phoneNo" name="phoneNo" value={formData.phoneNo} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.phoneNo && <div className="text-danger">{errors.phoneNo}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="username" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faUser} className="me-2" />User Name</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control" id="username" name="username" value={formData.username} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.username && <div className="text-danger">{errors.username}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="password" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faLock} className="me-2" />Password</label>
                        <div className="col-sm-9">
                            <input type="password" className="form-control" id="password" name="password" value={formData.password} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.password && <div className="text-danger">{errors.password}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="confirmPassword" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faLock} className="me-2" />Confirm Password</label>
                        <div className="col-sm-9">
                            <input type="password" className="form-control" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="address" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faHome} className="me-2" />Address</label>
                        <div className="col-sm-9">
                            <textarea className="form-control" id="address" name="address" rows="3" value={formData.address} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }}></textarea>
                            {errors.address && <div className="text-danger">{errors.address}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faCreditCard} className="me-2" />Card Type</label>
                        <div className="col-sm-9">
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="cardType" id="gold" value="gold" checked={formData.cardType === 'gold'} onChange={inputsHandler} />
                                <label className="form-check-label" htmlFor="gold">Gold</label>
                            </div>
                            <div className="form-check form-check-inline">
                                <input className="form-check-input" type="radio" name="cardType" id="titanium" value="titanium" checked={formData.cardType === 'titanium'} onChange={inputsHandler} />
                                <label className="form-check-label" htmlFor="titanium">Titanium</label>
                            </div>
                            {errors.cardType && <div className="text-danger">Card Type is required</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="selectBank" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faUniversity} className="me-2" />Select Bank</label>
                        <div className="col-sm-9">
                            <select className="form-select" id="selectBank" name="selectBank" value={formData.selectBank} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }}>
                                <option value="">Select Bank</option>
                                <option value="bank1">Bank of America</option>
                                <option value="bank2">Chase</option>
                                <option value="bank3">Citibank</option>
                            </select>
                            {errors.selectBank && <div className="text-danger">{errors.selectBank}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="savingsAccountNo" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faPiggyBank} className="me-2" />Savings Account No.</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control" id="savingsAccountNo" name="savingsAccountNo" value={formData.savingsAccountNo} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.savingsAccountNo && <div className="text-danger">{errors.savingsAccountNo}</div>}
                        </div>
                    </div>
                    <div className="mb-3 row form-row">
                        <label htmlFor="ifscCode" className="col-sm-3 col-form-label" style={{ display: 'flex', alignItems: 'center' }}><FontAwesomeIcon icon={faCode} className="me-2" />IFSC Code</label>
                        <div className="col-sm-9">
                            <input type="text" className="form-control" id="ifscCode" name="ifscCode" value={formData.ifscCode} onChange={inputsHandler} style={{ borderRadius: '8px', borderColor: '#ced4da', transition: 'border-color 0.3s ease-in-out' }} />
                            {errors.ifscCode && <div className="text-danger">{errors.ifscCode}</div>}
                        </div>
                    </div>

                    <div className="row button-row" style={{ marginTop: '30px', animation: 'slideInUp 0.7s ease-out' }}>
                        <div className="col-md-3 offset-md-1">
                            <button type="submit" className="btn btn-primary w-100 rounded-pill mt-2" style={{ borderRadius: '8px', padding: '12px 20px', fontWeight: '500', transition: 'transform 0.2s ease-in-out', backgroundColor: '#007bff', borderColor: '#007bff' }}>REGISTER</button>
                        </div>
                        <div className="col-md-3">
                            <button type="button" className="btn btn-secondary w-100 rounded-pill mt-2" onClick={handleReset} style={{ borderRadius: '8px', padding: '12px 20px', fontWeight: '500', transition: 'transform 0.2s ease-in-out', backgroundColor: '#6c757d', borderColor: '#6c757d' }}>RESET</button>
                        </div>
                        <div className="col-md-3">
                            <button type="button" className="btn btn-danger w-100 rounded-pill mt-2" onClick={handleCancel} style={{ borderRadius: '8px', padding: '12px 20px', fontWeight: '500', transition: 'transform 0.2s ease-in-out', backgroundColor: '#dc3545', borderColor: '#dc3545' }}>CANCEL</button>
                        </div>
                    </div>

                    <div className="text-center mt-3">
                        Already a member? <Link to="/login" target='_blank'>Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RegistrationForm;