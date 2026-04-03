import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const InsurancePage = () => {
  const insuranceProducts = [
    {
      title: 'Health Insurance',
      description:
        'Protect yourself and your family from unexpected medical expenses with our comprehensive health insurance plans.',
      image: "/hins.jpg",
      features: [
        "Coverage for doctor visits, hospital stays, and prescription drugs.",
        "Various plans to fit your budget and needs.",
        "Access to a wide network of healthcare providers."
      ]
    },
    {
      title: 'Auto Insurance',
      description:
        'Drive with confidence knowing you are protected with our reliable auto insurance coverage.',
      image: "/ins.jpg",
      features: [
        "Coverage for accidents, theft, and vandalism.",
        "Liability protection in case of an accident.",
        "Roadside assistance available."
      ]
    },
    {
      title: 'Home Insurance',
      description:
        'Protect your home and belongings from damage or loss with our comprehensive home insurance policies.',
      image: "/ins.jpg",
      features: [
        "Coverage for fire, theft, and natural disasters.",
        "Liability protection for accidents on your property.",
        "Optional flood and earthquake coverage."
      ]
    },
    {
      title: 'Life Insurance',
      description:
        'Provide financial security for your loved ones in the event of your passing with our life insurance options.',
      image: "/lins.jpg",
      features: [
        "Term life and whole life insurance policies available.",
        "Coverage for funeral expenses, debt, and future financial needs.",
        "Peace of mind knowing your family is protected."
      ]
    },
    {
      title: 'Term Life Insurance',
      description:
        'Provide financial security for your loved ones in the event of your passing with our life insurance options.',
      image: "/ins.jpg",
      features: [
        "Term life and whole life insurance policies available.",
        "Coverage for funeral expenses, debt, and future financial needs.",
        "Peace of mind knowing your family is protected."
      ]
    },
    {
      title: 'Group Health Insurance',
      description:
        'Provide financial security for your loved ones in the event of your passing with our life insurance options.',
      image: "/hins.jpg",
      features: [
        "Term life and whole life insurance policies available.",
        "Coverage for funeral expenses, debt, and future financial needs.",
        "Peace of mind knowing your family is protected."
      ]
    },
  ];

  return (
    <>
    <div style={{ marginTop: '85px'}}>
        <img src="/mimg.jpg" alt='images' className="d-block w-100"/>
    </div>
    <Container >
      <h1 className="text-center text-primary mt-4 mb-3">Insurance Products</h1>
      <p className="text-center mb-4">
        Explore our range of insurance products to find the coverage that's right for you.
      </p>

      <Row>
        {insuranceProducts.map((product, index) => (
          <Col md={6} lg={4} key={index} className="mb-4">
            <Card>
              <Card.Img variant="top" src={product.image} alt={product.title} style={{ height: '200px', objectFit: 'cover' }} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                 <ul>
                  {product.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <Button variant="primary"><Link to="/login"className='text-white' >Get a Quote</Link></Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    <footer >
      <div className='container-fluid bg-dark text-center text-white py-4'>
        <p> &copy;2025 Rupee Finance. All right reserved.</p>
      </div>

    </footer>
    </>
  );
};

export default InsurancePage;