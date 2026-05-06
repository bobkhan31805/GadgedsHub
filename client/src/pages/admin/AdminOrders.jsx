import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Form } from 'react-bootstrap';
import { Eye } from 'lucide-react';
import API from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/admin/orders');
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/admin/orders/${id}/status`, { status });
      toast.success('Status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getBadgeVariant = (status) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      case 'cancelled': return 'danger';
      default: return 'primary';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="fw-bold mb-4">Orders Management</h1>
      <div className="bg-white rounded-3 shadow-sm overflow-hidden">
        <Table hover responsive className="mb-0">
          <thead className="bg-light">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="py-3">CUSTOMER</th>
              <th className="py-3">TOTAL</th>
              <th className="py-3">STATUS</th>
              <th className="px-4 py-3">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="px-4 py-3 small text-muted">#{order._id.substring(0, 8)}...</td>
                <td className="py-3 fw-semibold">{order.shippingAddress.name}</td>
                <td className="py-3 fw-bold">${order.totalPrice.toFixed(2)}</td>
                <td className="py-3">
                  <Badge bg={getBadgeVariant(order.status)} className="text-capitalize fs-6 px-3 py-2">
                    {order.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Form.Select
                    size="sm"
                    className="d-inline-block w-auto me-2"
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </Form.Select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default AdminOrders;
