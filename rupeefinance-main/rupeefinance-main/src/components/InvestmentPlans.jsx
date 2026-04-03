import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const InvestmentPlanPage = () => {
  const investmentPlans = [
    {
      title: 'Aggressive Growth Plan',
      description:
        'Maximize your returns with high-growth stocks. Higher risk, higher potential reward.',
      image: "/inv.jpg",
      details: [
        "Primarily stocks with high-growth potential.",
        "Suitable for investors with a high risk tolerance and a long-term investment.",
        "Potential for significant gains but also higher volatility."
      ]
    },
    {
      title: 'Balanced Growth Plan',
      description:
        'A mix of stocks and bonds for steady growth with moderate risk.',
      image: "/inv.jpg",
      details: [
        "A mix of stocks and bonds to balance risk and return.",
        "Suitable for investors with a moderate risk tolerance.",
        "A more stable approach with potential for steady growth."
      ]
    },
    {
      title: 'Conservative Income Plan',
      description:
        'Focus on bonds and dividend stocks for stable income with low risk.',
      image: "/inv.jpg",
      details: [
        "Primarily bonds and dividend-paying stocks.",
        "Suitable for investors with a low risk tolerance seeking stable income.",
        "Lower potential for growth but also lower risk."
      ]
    },
  ];

  const investmentTips = [
    {
      title: "Start Investing Early",
      description: "The sooner you start, the more time your investments have to grow.",
      image: "/tips.jpg",
    },
    {
      title: "Focus on Long-Term Growth",
      description: "Don't get discouraged by short-term market fluctuations.",
      image: "/tips.jpg",
    },
    {
      title: "Diversify Your Investments",
      description: "Spreading your investments across different asset classes can reduce risk.",
      image: "/tips.jpg",
    },
  ];


  return (
    <>
    <Container style={{ marginTop: '85px' }}>
      <h1 className="text-center mt-4 mb-3 text-primary">Investment Plans</h1>
      <p className="text-center mb-4">Choose the plan that aligns with your risk tolerance and investment goals.</p>

      <Row>
        {investmentPlans.map((plan, index) => (
          <Col md={4} key={index} className="mb-3">
            <Card>
              <Card.Img variant="top" src={plan.image} alt={plan.title} />
              <Card.Body>
                <Card.Title>{plan.title}</Card.Title>
                <Card.Text>{plan.description}</Card.Text>
                 <ul>
                      {plan.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                <Button variant="primary"><Link to="/login"className='text-white' >Learn More</Link></Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h2 className="text-center mt-5 mb-3 text-primary">Investment Tips</h2>
      <Row>
        {investmentTips.map((tip, index) => (
          <Col md={4} key={index} className="mb-3">
            <Card>
              <Card.Img variant="top" src={tip.image} alt={tip.title} />
              <Card.Body>
                <Card.Title>{tip.title}</Card.Title>
                <Card.Text>{tip.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    <footer >
      <div className='container-fluid bg-dark text-center text-white py-5'>
        <p> &copy;2025 Rupee Finance. All right reserved.</p>
      </div>

    </footer>
    </>
  );
};

export default InvestmentPlanPage;