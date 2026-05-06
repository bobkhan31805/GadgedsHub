import React, { useState, useEffect } from 'react';
import { Row, Col, ListGroup, Card, Button, Form } from 'react-bootstrap';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck } from 'lucide-react';
import API from '../../services/api';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
    navigate('/cart');
  };

  if (loading) return <LoadingSpinner />;
  if (!product) return <div>Product not found</div>;

  return (
    <>
      <Link to="/shop" className="btn btn-light mb-4 d-inline-flex align-items-center">
        <ArrowLeft size={18} className="me-2" /> Back to Shop
      </Link>
      <Row>
        <Col md={6}>
          <img src={product.image} alt={product.name} className="img-fluid rounded-3 shadow-sm" />
        </Col>
        <Col md={3}>
          <ListGroup variant="flush" className="bg-transparent">
            <ListGroup.Item className="bg-transparent px-0 border-0">
              <h2 className="fw-bold">{product.name}</h2>
            </ListGroup.Item>
            <ListGroup.Item className="bg-transparent px-0 border-0">
              <span className="text-muted">Brand:</span> <strong>{product.brand}</strong>
            </ListGroup.Item>
            <ListGroup.Item className="bg-transparent px-0 border-0">
              <span className="text-muted">Category:</span> <strong>{product.category}</strong>
            </ListGroup.Item>
            <ListGroup.Item className="bg-transparent px-0">
              <h4 className="fw-bold text-primary mt-2">${product.price}</h4>
            </ListGroup.Item>
            <ListGroup.Item className="bg-transparent px-0">
              <p className="text-muted mt-3">{product.description}</p>
            </ListGroup.Item>
          </ListGroup>
          <div className="mt-4">
            <div className="d-flex align-items-center mb-3 text-success small fw-semibold">
              <Truck size={18} className="me-2" /> Free Delivery Available
            </div>
            <div className="d-flex align-items-center text-primary small fw-semibold">
              <ShieldCheck size={18} className="me-2" /> 2-Year Official Warranty
            </div>
          </div>
        </Col>
        <Col md={3}>
          <Card>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <Row>
                  <Col>Price:</Col>
                  <Col>
                    <strong>${product.price}</strong>
                  </Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Status:</Col>
                  <Col>
                    {product.countInStock > 0 ? (
                      <span className="text-success">In Stock</span>
                    ) : (
                      <span className="text-danger">Out of Stock</span>
                    )}
                  </Col>
                </Row>
              </ListGroup.Item>

              {product.countInStock > 0 && (
                <ListGroup.Item>
                  <Row className="align-items-center">
                    <Col>Qty</Col>
                    <Col>
                      <Form.Control
                        as="select"
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                      >
                        {[...Array(product.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </Form.Control>
                    </Col>
                  </Row>
                </ListGroup.Item>
              )}

              <ListGroup.Item className="p-3">
                <Button
                  onClick={handleAddToCart}
                  className="w-100 py-2 fw-bold"
                  type="button"
                  disabled={product.countInStock === 0}
                >
                  Add to Cart
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ProductDetailPage;
