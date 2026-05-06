import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Card className="h-100">
      <Link to={`/product/${product._id}`}>
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ height: '200px', objectFit: 'cover' }}
        />
      </Link>
      <Card.Body className="d-flex flex-column">
        <Card.Title as="div" className="mb-2">
          <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
            <strong>{product.name}</strong>
          </Link>
        </Card.Title>
        <Card.Text as="div" className="text-muted mb-2">
          {product.brand}
        </Card.Text>
        <Card.Text as="h5" className="mb-3">
          ${product.price}
        </Card.Text>
        <Button
          onClick={handleAddToCart}
          variant="primary"
          className="mt-auto d-flex align-items-center justify-content-center"
          disabled={product.countInStock === 0}
        >
          <ShoppingCart size={18} className="me-2" />
          {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
