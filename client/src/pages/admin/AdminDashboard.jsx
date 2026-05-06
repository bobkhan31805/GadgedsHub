import React, { useState, useEffect } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { ShoppingBag, Users, DollarSign, Package } from 'lucide-react';
import API from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/admin/stats');
        setStats(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'primary' },
    { title: 'Total Orders', value: stats.ordersCount, icon: ShoppingBag, color: 'success' },
    { title: 'Products', value: stats.productsCount, icon: Package, color: 'info' },
    { title: 'Admin Users', value: stats.usersCount, icon: Users, color: 'warning' },
  ];

  return (
    <div>
      <h1 className="fw-bold mb-4">Dashboard Overview</h1>
      <Row>
        {statCards.map((card, idx) => (
          <Col key={idx} md={3} className="mb-4">
            <Card className="shadow-sm border-0 h-100 overflow-hidden">
              <Card.Body className="d-flex align-items-center">
                <div className={`bg-${card.color} bg-opacity-10 p-3 rounded-3 me-3 text-${card.color}`}>
                  <card.icon size={28} />
                </div>
                <div>
                  <div className="small text-muted fw-semibold">{card.title}</div>
                  <h3 className="fw-bold mb-0">{card.value}</h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-4">
        <Col md={8}>
          <Card className="shadow-sm border-0 p-4 h-100">
            <h5 className="fw-bold mb-4">Recent Activity</h5>
            <p className="text-muted">Sales tracking and user interaction logs will appear here.</p>
            <div className="bg-light p-5 rounded-3 text-center border border-dashed">
               <span className="text-muted">Activity graph placeholder</span>
            </div>
          </Card>
        </Col>
        <Col md={4}>
           <Card className="shadow-sm border-0 p-4 h-100">
            <h5 className="fw-bold mb-4">Top Categories</h5>
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1 small">
                <span>Smart Watches</span>
                <span>45%</span>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div className="progress-bar bg-primary" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1 small">
                <span>Earbuds</span>
                <span>30%</span>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div className="progress-bar bg-success" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1 small">
                <span>Headphones</span>
                <span>25%</span>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div className="progress-bar bg-info" style={{ width: '25%' }}></div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
