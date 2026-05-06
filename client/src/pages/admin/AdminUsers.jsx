import React, { useState, useEffect } from 'react';
import { Table, Badge } from 'react-bootstrap';
import API from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await API.get('/admin/users');
        setUsers(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="fw-bold mb-4">User Management</h1>
      <div className="bg-white rounded-3 shadow-sm overflow-hidden">
        <Table hover responsive className="mb-0">
          <thead className="bg-light">
            <tr>
              <th className="px-4 py-3">NAME</th>
              <th className="py-3">EMAIL</th>
              <th className="py-3">ROLE</th>
              <th className="px-4 py-3">CREATED AT</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td className="px-4 py-3 fw-bold">{user.name}</td>
                <td className="py-3">{user.email}</td>
                <td className="py-3">
                  <Badge bg={user.role === 'admin' ? 'danger' : 'primary'}>
                    {user.role.toUpperCase()}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-muted">{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <div className="mt-4 p-4 bg-light rounded-3 border border-dashed text-center">
        <p className="text-muted mb-0">Guest users who place orders are tracked within the individual order records.</p>
      </div>
    </div>
  );
};

export default AdminUsers;
