import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Form, Button, Card } from 'react-bootstrap';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  return (
    <Row>
      <Col md={8}>
        <h1 className="fw-bold mb-4">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="bg-white p-5 text-center rounded-3 shadow-sm">
            <ShoppingBag size={64} className="text-muted mb-3 opacity-25" />
            <h3 className="mb-4">Your cart is empty</h3>
            <Link to="/shop" className="btn btn-primary px-4 py-2 fw-bold">
              Start Shopping
            </Link>
          </div>
        ) : (
          <ListGroup variant="flush" className="shadow-sm rounded-3 overflow-hidden">
            {cartItems.map((item) => (
              <ListGroup.Item key={item.product} className="p-4">
                <Row className="align-items-center">
                  <Col md={2}>
                    <Image src={item.image} alt={item.name} fluid rounded />
                  </Col>
                  <Col md={3}>
                    <Link to={`/product/${item.product}`} className="text-decoration-none text-dark fw-bold">
                      {item.name}
                    </Link>
                  </Col>
                  <Col md={2}>${item.price}</Col>
                  <Col md={2}>
                    <Form.Control
                      as="select"
                      value={item.qty}
                      onChange={(e) => updateQty(item.product, Number(e.target.value))}
                    >
                      {[...Array(item.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Control>
                  </Col>
                  <Col md={2}>
                    <Button
                      type="button"
                      variant="light"
                      onClick={() => removeFromCart(item.product)}
                    >
                      <Trash2 size={18} className="text-danger" />
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <h4 className="fw-bold mb-4">Order Summary</h4>
            <ListGroup variant="flush">
              <ListGroup.Item className="d-flex justify-content-between px-0">
                <span>Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)}):</span>
                <span>${totalPrice.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between px-0">
                <span>Shipping:</span>
                <span className="text-success">FREE</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between px-0 fw-bold fs-5 pt-4 border-top">
                <span>Total:</span>
                <span className="text-primary">${totalPrice.toFixed(2)}</span>
              </ListGroup.Item>
            </ListGroup>
            <Button
              type="button"
              className="w-100 py-3 mt-4 fw-bold d-flex align-items-center justify-content-center"
              disabled={cartItems.length === 0}
              onClick={checkoutHandler}
            >
              Checkout <ArrowRight size={20} className="ms-2" />
            </Button>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default CartPage;
