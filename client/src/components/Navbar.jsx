import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, Badge } from 'react-bootstrap';
import { ShoppingCart, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartItems } = useCart();
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="white" expand="lg" sticky="top" className="navbar">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
          GadgetHub
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
          <Nav className="align-items-center">
            <Nav.Link as={Link} to="/cart" className="position-relative me-3">
              <ShoppingCart size={20} />
              {cartItems.length > 0 && (
                <Badge pill bg="primary" className="position-absolute top-0 start-100 translate-middle">
                  {cartItems.length}
                </Badge>
              )}
            </Nav.Link>
            {admin ? (
              <>
                <Nav.Link as={Link} to="/admin" className="me-2">
                  <LayoutDashboard size={20} className="me-1" />
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/admin/products" className="me-2">
                  Products
                </Nav.Link>
                <Nav.Link as={Link} to="/admin/orders" className="me-2">
                  Orders
                </Nav.Link>
                <Nav.Link onClick={handleLogout} className="text-danger">
                  <LogOut size={20} className="me-1" />
                  Logout
                </Nav.Link>
              </>
            ) : (
              <Nav.Link as={Link} to="/admin/login">
                <User size={20} />
              </Nav.Link>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
