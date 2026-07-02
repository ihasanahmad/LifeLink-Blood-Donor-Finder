import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './EmergencyRequests.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const EmergencyRequests = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    recipientName: '',
    bloodGroup: 'A+',
    city: '',
    hospital: '',
    contactNumber: '',
  });

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/requests');
      setRequests(data);
    } catch {
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to post a request');
    setSubmitting(true);
    try {
      await API.post('/requests', form);
      toast.success('Emergency request posted!');
      setShowForm(false);
      setForm({ recipientName: '', bloodGroup: 'A+', city: '', hospital: '', contactNumber: '' });
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post request');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1><i className="fas fa-exclamation-triangle"></i> Emergency Blood Requests</h1>
          <p>Active emergency requests from patients who urgently need blood</p>
        </div>
      </div>

      <div className="container section">
        <div className="emergency-actions">
          <h3>{requests.length} active request{requests.length !== 1 ? 's' : ''}</h3>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <i className="fas fa-plus"></i> Post Emergency Request
          </button>
        </div>

        {showForm && (
          <div className="card mb-3 request-form-card">
            <h3 className="mb-2"><i className="fas fa-edit"></i> Post Emergency Blood Request</h3>
            <form onSubmit={handleSubmit} className="request-form">
              <div className="form-group">
                <label>Patient / Recipient Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full name"
                  value={form.recipientName}
                  onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Blood Group Needed</label>
                <select
                  className="form-control"
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                >
                  {BLOOD_GROUPS.map((bg) => <option key={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Hospital Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Hospital name"
                  value={form.hospital}
                  onChange={(e) => setForm({ ...form, hospital: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Phone number"
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Posting...' : <><i className="fas fa-paper-plane"></i> Submit Request</>}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="spinner"></div>
        ) : requests.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-check-circle" style={{ color: '#27ae60' }}></i>
            <h3>No active emergency requests</h3>
            <p>There are currently no pending emergency blood requests.</p>
          </div>
        ) : (
          <div className="requests-grid">
            {requests.map((req) => (
              <div key={req._id} className="request-card card urgent">
                <div className="request-card-header">
                  <div className="blood-badge">{req.bloodGroup}</div>
                  <span className="badge badge-danger">
                    <i className="fas fa-exclamation-circle"></i> URGENT
                  </span>
                </div>
                <div className="request-info">
                  <h3>{req.recipientName}</h3>
                  <p><i className="fas fa-hospital"></i> {req.hospital}</p>
                  <p><i className="fas fa-map-marker-alt"></i> {req.city}</p>
                  <p><i className="fas fa-calendar"></i> {formatDate(req.createdAt)}</p>
                </div>
                <a href={`tel:${req.contactNumber}`} className="btn btn-danger btn-sm contact-btn">
                  <i className="fas fa-phone"></i> {req.contactNumber}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyRequests;
