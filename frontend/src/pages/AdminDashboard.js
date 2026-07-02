import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../api/axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, requestsRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users'),
        API.get('/admin/requests'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setRequests(requestsRes.data);
    } catch {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
      toast.success('User deleted');
    } catch {
      toast.error('Failed to delete user');
    }
  };

  const updateRequestStatus = async (id, status) => {
    try {
      const { data } = await API.patch(`/admin/requests/${id}`, { requestStatus: status });
      setRequests(requests.map((r) => (r._id === id ? data : r)));
      toast.success('Request status updated');
    } catch {
      toast.error('Failed to update request');
    }
  };

  const deleteRequest = async (id) => {
    if (!window.confirm('Delete this request?')) return;
    try {
      await API.delete(`/admin/requests/${id}`);
      setRequests(requests.filter((r) => r._id !== id));
      toast.success('Request deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  if (loading) return <div className="spinner" style={{ marginTop: 80 }}></div>;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1><i className="fas fa-shield-alt"></i> Admin Dashboard</h1>
          <p>Manage users, donors, and blood requests</p>
        </div>
      </div>

      <div className="container section">
        <div className="admin-tabs">
          {['dashboard', 'users', 'requests'].map((tab) => (
            <button
              key={tab}
              className={`admin-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              <i className={`fas fa-${tab === 'dashboard' ? 'chart-bar' : tab === 'users' ? 'users' : 'list'}`}></i>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <div>
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <i className="fas fa-users"></i>
                <div>
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="admin-stat-card">
                <i className="fas fa-heartbeat"></i>
                <div>
                  <h3>{stats.totalDonors}</h3>
                  <p>Total Donors</p>
                </div>
              </div>
              <div className="admin-stat-card green">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h3>{stats.availableDonors}</h3>
                  <p>Available Donors</p>
                </div>
              </div>
              <div className="admin-stat-card">
                <i className="fas fa-clipboard-list"></i>
                <div>
                  <h3>{stats.totalRequests}</h3>
                  <p>Total Requests</p>
                </div>
              </div>
              <div className="admin-stat-card orange">
                <i className="fas fa-clock"></i>
                <div>
                  <h3>{stats.pendingRequests}</h3>
                  <p>Pending Requests</p>
                </div>
              </div>
            </div>

            <div className="card mt-3">
              <h3 className="mb-2"><i className="fas fa-tint"></i> Donors by Blood Group</h3>
              <div className="blood-stats">
                {stats.bloodGroupStats.map((bg) => (
                  <div key={bg._id} className="blood-stat-item">
                    <span className="blood-stat-group">{bg._id}</span>
                    <div className="blood-stat-bar-wrap">
                      <div
                        className="blood-stat-bar"
                        style={{ width: `${Math.min((bg.count / stats.totalDonors) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <span className="blood-stat-count">{bg.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="card">
            <h3 className="mb-2"><i className="fas fa-users"></i> All Users ({users.length})</h3>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Registered</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td><i className="fas fa-user text-gray"></i> {u.name}</td>
                      <td>{u.email}</td>
                      <td><span className="badge badge-secondary">{u.role}</span></td>
                      <td>{formatDate(u.createdAt)}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && (
                <div className="empty-state" style={{ padding: '30px' }}>
                  <i className="fas fa-users"></i>
                  <h3>No users found</h3>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div className="card">
            <h3 className="mb-2"><i className="fas fa-list"></i> All Blood Requests ({requests.length})</h3>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>Recipient</th>
                    <th>Blood Group</th>
                    <th>Hospital</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => (
                    <tr key={req._id}>
                      <td>{req.recipientName}</td>
                      <td><strong className="text-red">{req.bloodGroup}</strong></td>
                      <td>{req.hospital}</td>
                      <td>{req.city}</td>
                      <td>
                        <span className={`badge badge-${
                          req.requestStatus === 'pending' ? 'warning' :
                          req.requestStatus === 'fulfilled' ? 'success' : 'danger'
                        }`}>
                          {req.requestStatus}
                        </span>
                      </td>
                      <td>{formatDate(req.createdAt)}</td>
                      <td className="actions-cell">
                        {req.requestStatus === 'pending' && (
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => updateRequestStatus(req._id, 'fulfilled')}
                          >
                            <i className="fas fa-check"></i>
                          </button>
                        )}
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteRequest(req._id)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {requests.length === 0 && (
                <div className="empty-state" style={{ padding: '30px' }}>
                  <i className="fas fa-clipboard-list"></i>
                  <h3>No requests found</h3>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
