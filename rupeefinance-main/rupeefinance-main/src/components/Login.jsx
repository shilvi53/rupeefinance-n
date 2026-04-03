import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!username) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length === 0) {
      console.log('Form submitted:', { username, password });
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <div className="container login-container" style={{
      animation: 'slideIn 1s ease-in-out',
    }}>
      <style>
        {`
            body {
                background: linear-gradient(to bottom,rgb(243, 187, 68),rgb(224, 26, 0));
                font-family: 'Roboto', sans-serif;
                min-height: 100vh;
                transition: background 0.3s ease-in-out;
            }

            .left-content h1 {
                font-size: 3em;
                margin-bottom: 20px;
                animation: fadeIn 1.5s ease-in-out;
            }

            .left-content p {
                font-size: 1.2em;
                line-height: 1.6;
                animation: fadeIn 2s ease-in-out;
            }

            .min-vh-100 {
                min-height: 100vh;
            }

            .login-container {
                animation: slideIn 1s ease-in-out;
            }

            .input-group-text {
                background: #8e2de2;
                color: #fff;
            }

            .input-group-text .svg-inline--fa {
                margin-right: 5px;
            }

            .btn-primary {
                background: linear-gradient(to right, #8e2de2, #ff9966);
                border: none;
                transition: background 0.3s ease-in-out;
            }

            .btn-primary:hover {
                background: linear-gradient(to right, #4a00e0, #ff9966);
            }

            .text-danger {
                font-size: 0.85em;
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }

            @keyframes slideIn {
                from {
                    transform: translateX(-100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `}
      </style>
      <div className="row align-items-center min-vh-100" style={{ marginTop: '60px' }}>
        <div className="col-lg-6 bg-primary text-white p-5 rounded-left shadow-lg">
          <div className="left-content" style={{
            animation: 'fadeIn 1.5s ease-in-out'
          }}>
            <h1>Welcome to Rupee Finance</h1>
            <p style={{ animation: 'fadeIn 2s ease-in-out', fontSize: '1.2em', lineHeight: '1.6' }}>Rupee Finance Pvt. Ltd., established in 2025, is an Indian financial services company that offers diverse loan products and insurance services. For over thirty years, it has been dedicated to helping customers find the best financial solutions.</p>
          </div>
        </div>
        <div className="col-lg-6 bg-white p-5 rounded-right shadow-lg">
          <h2 className="text-center text-secondary mb-4">User Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3 input-group">
              <div className="input-group-prepend">
                <span className="input-group-text" style={{ background: '#8e2de2', color: '#fff' }}>
                  <FontAwesomeIcon icon={faUser} size='lg' fade />
                </span>
              </div>
              <input
                type="text"
                className="form-control"
                id="username"
                name="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              {errors.username && <div className="text-danger mt-1" style={{ fontSize: '0.85em' }}>{errors.username}</div>}
            </div>
            <div className="form-group mb-3 input-group">
              <div className="input-group-prepend">
                <span className="input-group-text" style={{ background: '#8e2de2', color: '#fff' }}>
                  <FontAwesomeIcon icon={faLock} size='lg' fade />
                </span>
              </div>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <div className="text-danger mt-1" style={{ fontSize: '0.85em' }}>{errors.password}</div>}
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <input type="checkbox" id="remember" name="remember" />
                <label htmlFor="remember" className="ms-2">Remember me</label>
              </div>
              <Link target='blank' to="/" className="text-primary">Forgot password?</Link>
            </div>
            <button type="submit" className="btn btn-primary w-100 mb-3" style={{
              background: 'linear-gradient(to right, #8e2de2, #ff9966)',
              border: 'none',
              transition: 'background 0.3s ease-in-out'
            }}>Login</button>
          </form>
          <div className="text-center">
            <span>Don't have an account? </span><Link  target='blank' to="/register" className="text-primary fw-bold">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
