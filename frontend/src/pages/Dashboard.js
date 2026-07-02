import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [donor, setDonor] = useState(null);
  const [myRequests, setMyRequests] = useState([]);
  const [loadingDonor, setLoadingDonor] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);

  useEffect(() => {
    API.get('/donors/my')
      .then(({ data }) => setDonor(data))
      .catch(() => setDonor(null))
      .finally(() => setLoadingDonor(false));

    API.get('/requests/my')
      .then(({ data }) => setMyRequests(data))
      .catch(() => setMyRequests([]))
      .finally(() => setLoadingRequests(false));
  }, []);

  const toggleAvailability = async () => {
    try {
      const { data } = await API.patch('/donors/availability', { isAvailable: !donor.isAvailable });
      setDonor(data);
      toast.success(`Status updated to ${data.isAvailable ? 'Available' : 'Not Available'}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteRequest = async (id) => {
    if (!window.confirm('Delete this request?')) return;
    try {
      await API.delete(`/requests/${id}`);
      setMyRequests(myRequests.filter((r) => r._id !== id));
      toast.success('Request deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1><i className="fas fa-tachometer-alt"></i> My Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
      </div>

      <div className="container section">
        <div className="dashboard-grid">
          {/* Donor Profile Card */}
          <div className="card donor-status-card">
            <h2><i className="fas fa-id-card"></i> Donor Profile</h2>

            {loadingDonor ? (
              <div className="spinner"></div>
            ) : donor ? (
              <div className="donor-status">
                <div className="status-blood-group">{donor.bloodGroup}</div>
                <div className="status-info">
                  <p><i className="fas fa-map-marker-alt"></i> {donor.city}</p>
                  <p><i className="fas fa-phone"></i> {donor.contactNumber}</p>
                </div>
                <div className="availability-toggle">
                  <span>Availability Status:</span>
                  <span className={`badge ${donor.isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {donor.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
                <div className="dashboard-btns">
                  <button
                    className={`btn btn-sm ${donor.isAvailable ? 'btn-danger' : 'btn-success'}`}
                    onClick={toggleAvailability}
                  >
                    <i className={`fas fa-${donor.isAvailable ? 'times' : 'check'}`}></i>
                    {donor.isAvailable ? 'Mark Not Available' : 'Mark Available'}
                  </button>
                  <Link to="/donor-profile" className="btn btn-outline btn-sm">
                    <i className="fas fa-edit"></i> Edit Profile
                  </Link>
                </div>
              </div>
            ) : (
              <div className="no-profile">
                <i className="fas fa-user-plus"></i>
                <p>You haven't set up a donor profile yet.</p>
                <Link to="/donor-profile" className="btn btn-primary btn-sm">
                  <i className="fas fa-plus"></i> Create Donor Profile
                </Link>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="card quick-stats-card">
            <h2><i className="fas fa-chart-bar"></i> Quick Stats</h2>
            <div className="quick-stats">
              <div className="quick-stat">
                <span className="qs-value">{myRequests.length}</span>
                <span className="qs-label">My Requests</span>
              </div>
              <div className="quick-stat">
                <span className="qs-value">{myRequests.filter(r => r.requestStatus === 'pending').length}</span>
                <span className="qs-label">Pending</span>
              </div>
              <div className="quick-stat">
                <span className="qs-value">{donor ? (donor.isAvailable ? '✓' : '✗') : '-'}</span>
                <span className="qs-label">Available</span>
              </div>
            </div>
            <div className="quick-links mt-2">
              <Link to="/donors" className="quick-link">
                <i className="fas fa-search"></i> Find Donors
              </Link>
              <Link to="/emergency" className="quick-link">
                <i className="fas fa-exclamation-triangle"></i> Emergency Requests
              </Link>
            </div>
          </div>
        </div>

        {/* My Blood Requests */}
        <div className="card mt-3">
          <div className="section-header">
            <h2><i className="fas fa-list"></i> My Blood Requests</h2>
            <Link to="/emergency" className="btn btn-primary btn-sm">
              <i className="fas fa-plus"></i> New Request
            </Link>
          </div>

          {loadingRequests ? (
            <div className="spinner"></div>
          ) : myRequests.length === 0 ? (
            <div className="empty-state" style={{ padding: '30px' }}>
              <i className="fas fa-clipboard-list"></i>
              <h3>No requests yet</h3>
              <p>You haven't posted any blood requests.</p>
            </div>
          ) : (
            <div className="requests-table">
              <table>
                <thead>
                  <tr>
                    <th>Recipient</th>
                    <th>Blood Group</th>
                    <th>Hospital</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myRequests.map((req) => (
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
                      <td>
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
