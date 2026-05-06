import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Mail, LayoutDashboard, User, Shield, Truck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer mt-auto py-5 border-top bg-dark text-white">
      <Container>
        <Row className="gy-4">
          <Col lg={4} md={12}>
            <h5 className="mb-4 fw-bold text-primary">GadgetHub</h5>
            <p className="text-white-50">
              Leading the way in premium tech gadgets since 2024. Quality products, 
              global shipping, and world-class support.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white-50 hover-primary"><Mail size={20} /></a>
              <a href="#" className="text-white-50 hover-primary"><LayoutDashboard size={20} /></a>
              <a href="#" className="text-white-50 hover-primary"><User size={20} /></a>
            </div>
          </Col>
          
          <Col lg={2} md={4} xs={6}>
            <h6 className="mb-4 fw-bold">Shop</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/shop" className="text-white-50 text-decoration-none">All Products</Link></li>
              <li className="mb-2"><Link to="/shop?category=Smart Watches" className="text-white-50 text-decoration-none">Smart Watches</Link></li>
              <li className="mb-2"><Link to="/shop?category=Earbuds" className="text-white-50 text-decoration-none">Earbuds</Link></li>
              <li className="mb-2"><Link to="/shop?category=Headphones" className="text-white-50 text-decoration-none">Headphones</Link></li>
            </ul>
          </Col>

          <Col lg={2} md={4} xs={6}>
            <h6 className="mb-4 fw-bold">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/contact" className="text-white-50 text-decoration-none">Contact Us</Link></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Shipping Policy</a></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Returns & Exchanges</a></li>
              <li className="mb-2"><a href="#" className="text-white-50 text-decoration-none">Privacy Policy</a></li>
            </ul>
          </Col>

          <Col lg={4} md={4}>
            <h6 className="mb-4 fw-bold">Stay Updated</h6>
            <p className="small text-white-50 mb-3">Subscribe to get special offers and gadget news.</p>
            <Form className="d-flex">
              <Form.Control
                type="email"
                placeholder="Email address"
                className="bg-secondary border-0 text-white me-2"
              />
              <Button variant="primary">Join</Button>
            </Form>
          </Col>
        </Row>
        
        <hr className="my-5 border-secondary opacity-25" />
        
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0 text-white-50 small">
              &copy; {new Date().getFullYear()} GadgetHub Inc. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end mt-3 mt-md-0">
            <img src="https://img.icons8.com/color/48/000000/visa.png" width="30" className="me-2 opacity-75" alt="Visa" />
            <img src="https://img.icons8.com/color/48/000000/mastercard.png" width="30" className="me-2 opacity-75" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/000000/paypal.png" width="30" className="opacity-75" alt="Paypal" />
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
