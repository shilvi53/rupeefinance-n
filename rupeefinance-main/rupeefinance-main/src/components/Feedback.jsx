import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

function FeedbackPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !feedback) {
      setError('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    console.log('Feedback submitted:', { name, email, feedback, rating });

    setName('');
    setEmail('');
    setFeedback('');
    setRating(5);
    setSubmitted(true);
    setError('');

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  const pageStyle = {
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    marginTop: '85px',
  };

  const footerStyle = {
    backgroundColor: '#343a40',
    color: 'white',
    textAlign: 'center',
    padding: '20px',
    marginTop: 'auto',
  };

  const formContainerStyle = {
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
    backgroundColor: 'white',
  };

  const buttonStyle = {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
    display: 'block', // Make the button a block element
    margin: '0 auto', // Center horizontally
  };

  return (
    <div style={pageStyle}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6} style={formContainerStyle}>
            <h2 className="text-center mt-1 mb-3" style={{ color: '#007bff' }}>
              Feedback Page
            </h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {submitted && (
              <Alert variant="success">Thank you for your feedback!</Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formFeedback">
                <Form.Label>Feedback</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Enter your feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formRating">
                <Form.Label>Rating</Form.Label>
                <Form.Control
                  type="range"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value))}
                />
                <p>Rating: {rating} / 5</p>
              </Form.Group>

              <Button variant="primary" type="submit" style={buttonStyle}>
                Submit Feedback
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>

      <footer style={footerStyle}>
        <p>© {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default FeedbackPage;