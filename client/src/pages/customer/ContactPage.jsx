import React, { useState } from 'react';
import { Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'react-toastify';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <h1 className="fw-bold mb-4 text-center">Contact Us</h1>
      <p className="text-center text-muted mb-5 max-width-700 mx-auto">
        Have questions about our products or need help with an order? Our team is here to assist you.
      </p>

      <Row>
        <Col md={5} className="mb-4">
          <Card className="shadow-sm border-0 bg-primary text-white p-4 h-100">
            <h3 className="fw-bold mb-4">Contact Information</h3>
            <div className="d-flex align-items-center mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-circle me-3">
                <Phone size={24} />
              </div>
              <div>
                <div className="small opacity-75">Phone Number</div>
                <div className="fw-bold">+1 234 567 890</div>
              </div>
            </div>
            <div className="d-flex align-items-center mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-circle me-3">
                <Mail size={24} />
              </div>
              <div>
                <div className="small opacity-75">Email Address</div>
                <div className="fw-bold">support@gadgethub.com</div>
              </div>
            </div>
            <div className="d-flex align-items-center mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-circle me-3">
                <MapPin size={24} />
              </div>
              <div>
                <div className="small opacity-75">Office Location</div>
                <div className="fw-bold">123 Tech Avenue, Silicon Valley, CA</div>
              </div>
            </div>
          </Card>
        </Col>
        <Col md={7}>
          <Card className="shadow-sm border-0 p-4">
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </Form.Group>
              <Button type="submit" variant="primary" className="px-5 py-3 fw-bold">
                <Send size={18} className="me-2" /> Send Message
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ContactPage;
