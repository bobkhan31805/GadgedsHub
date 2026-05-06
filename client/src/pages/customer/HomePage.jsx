import React, { useState, useEffect } from 'react';
import { Row, Col, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import ProductCard from '../../components/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { ArrowRight } from 'lucide-react';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get('/products');
        setProducts(data.slice(0, 4)); // Show only featured products
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <section className="hero-section text-center mb-5 rounded-3">
        <Container>
          <h1 className="display-3 fw-bold mb-3">Upgrade Your Tech Game</h1>
          <p className="lead mb-4 opacity-75">
            Discover the latest smart watches, earbuds, and accessories at GadgetHub.
          </p>
          <Button as={Link} to="/shop" variant="primary" size="lg" className="px-5 py-3 fw-bold">
            Shop Now <ArrowRight size={20} className="ms-2" />
          </Button>
        </Container>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Featured Products</h2>
          <Link to="/shop" className="text-primary text-decoration-none fw-semibold">
            View All Products
          </Link>
        </div>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <Row>
            {products.map((product) => (
              <Col key={product._id} sm={12} md={6} lg={4} xl={3} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        )}
      </section>

      <section className="bg-white p-5 rounded-3 shadow-sm mb-5">
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="fw-bold mb-3">Why Shop With Us?</h2>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
                  <div className="text-primary fw-bold" style={{ width: '24px', textAlign: 'center' }}>✓</div>
                </div>
                <span>Free Express Shipping on orders over $500</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
                  <div className="text-primary fw-bold" style={{ width: '24px', textAlign: 'center' }}>✓</div>
                </div>
                <span>2-Year Warranty on all electronic devices</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3">
                  <div className="text-primary fw-bold" style={{ width: '24px', textAlign: 'center' }}>✓</div>
                </div>
                <span>24/7 Dedicated Customer Support</span>
              </li>
            </ul>
          </Col>
          <Col md={6} className="text-center">
             <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop" alt="Customer Support" className="img-fluid rounded-3" />
          </Col>
        </Row>
      </section>
    </>
  );
};

export default HomePage;
