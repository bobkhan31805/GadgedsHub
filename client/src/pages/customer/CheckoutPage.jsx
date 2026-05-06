import React, { useState } from 'react';
import { Form, Button, Row, Col, Card, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import API from '../../services/api';
import { toast } from 'react-toastify';
import { CreditCard, Truck } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        orderItems: cartItems,
        shippingAddress: formData,
        totalPrice: totalPrice,
      };

      const { data } = await API.post('/orders', orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate(`/order-confirmation/${data._id}`);
    } catch (error) {
      console.error(error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <Row>
      <Col md={8}>
        <Card className="shadow-sm border-0 mb-4">
          <Card.Body className="p-4">
            <h2 className="fw-bold mb-4 d-flex align-items-center">
              <Truck size={28} className="me-2 text-primary" /> Shipping Details
            </h2>
            <Form onSubmit={submitHandler}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      required
                      placeholder="Enter your phone"
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  required
                  placeholder="Street address"
                  onChange={handleChange}
                />
              </Form.Group>

              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      required
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Postal Code</Form.Label>
                    <Form.Control
                      type="text"
                      name="postalCode"
                      required
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      type="text"
                      name="country"
                      required
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <div className="bg-light p-4 rounded-3 mt-4 mb-4">
                <h5 className="fw-bold mb-3 d-flex align-items-center">
                  <CreditCard size={20} className="me-2 text-primary" /> Payment Method
                </h5>
                <Form.Check
                  type="radio"
                  label="Cash on Delivery (Standard)"
                  name="paymentMethod"
                  id="cod"
                  defaultChecked
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-100 py-3 fw-bold"
                disabled={loading}
              >
                {loading ? 'Processing...' : `Place Order - $${totalPrice.toFixed(2)}`}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <h4 className="fw-bold mb-4">Order Review</h4>
            <ListGroup variant="flush">
              {cartItems.map((item) => (
                <ListGroup.Item key={item.product} className="px-0">
                  <Row className="align-items-center">
                    <Col xs={3}>
                      <img src={item.image} alt={item.name} className="img-fluid rounded" />
                    </Col>
                    <Col xs={9}>
                      <div className="small fw-bold">{item.name}</div>
                      <div className="small text-muted">{item.qty} x ${item.price}</div>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
              <ListGroup.Item className="d-flex justify-content-between px-0 fw-bold mt-3 border-top pt-3">
                <span>Order Total:</span>
                <span className="text-primary">${totalPrice.toFixed(2)}</span>
              </ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default CheckoutPage;
