import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Printer } from 'lucide-react';
import { Card, Button, Row, Col, ListGroup } from 'react-bootstrap';
import API from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`);
        setOrder(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!order) return <div className="text-center py-5">Order not found</div>;

  return (
    <div className="max-width-700 mx-auto py-5">
      <div className="text-center mb-5">
        <CheckCircle size={64} className="text-success mb-3" />
        <h1 className="fw-bold">Thank You for Your Order!</h1>
        <p className="text-muted">Order ID: <span className="text-dark fw-bold">#{order._id}</span></p>
        <p>A confirmation email has been sent to your inbox.</p>
      </div>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body className="p-4">
          <h5 className="fw-bold mb-4 d-flex align-items-center">
            <Package size={20} className="me-2 text-primary" /> Order Details
          </h5>
          <ListGroup variant="flush">
            {order.orderItems.map((item) => (
              <ListGroup.Item key={item._id} className="px-0">
                <Row className="align-items-center">
                  <Col xs={2}>
                    <img src={item.image} alt={item.name} className="img-fluid rounded" />
                  </Col>
                  <Col xs={6}>
                    <div className="fw-bold">{item.name}</div>
                  </Col>
                  <Col xs={4} className="text-end">
                    {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
            <ListGroup.Item className="d-flex justify-content-between px-0 fw-bold fs-5 pt-3 border-top mt-2">
              <span>Total Amount Paid:</span>
              <span className="text-primary">${order.totalPrice.toFixed(2)}</span>
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>

      <Row>
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="fw-bold text-muted mb-3">Shipping Address</h6>
              <p className="mb-0">
                {order.shippingAddress.name}<br />
                {order.shippingAddress.phone}<br />
                {order.shippingAddress.address}<br />
                {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
                {order.shippingAddress.country}
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="fw-bold text-muted mb-3">Order Status</h6>
              <div className="badge bg-primary fs-6 p-2 mb-3 text-capitalize">{order.status}</div>
              <p className="small text-muted">We will notify you once your order has been shipped.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="mt-5 text-center d-flex justify-content-center gap-3">
        <Button as={Link} to="/shop" variant="primary" className="px-4 py-2 fw-bold">
          Continue Shopping <ArrowRight size={18} className="ms-2" />
        </Button>
        <Button variant="outline-secondary" className="px-4 py-2 fw-bold" onClick={() => window.print()}>
          <Printer size={18} className="me-2" /> Print Receipt
        </Button>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
