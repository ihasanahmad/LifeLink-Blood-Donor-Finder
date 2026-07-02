import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../api/axios';
import './DonorProfile.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const DonorProfile = () => {
  const [donor, setDonor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    bloodGroup: 'A+',
    city: '',
    contactNumber: '',
    isAvailable: true,
  });

  useEffect(() => {
    API.get('/donors/my')
      .then(({ data }) => {
        setDonor(data);
        setForm({
          bloodGroup: data.bloodGroup,
          city: data.city,
          contactNumber: data.contactNumber,
          isAvailable: data.isAvailable,
        });
      })
      .catch(() => setDonor(null))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (donor) {
        const { data } = await API.put('/donors', form);
        setDonor(data);
        toast.success('Donor profile updated!');
      } else {
        const { data } = await API.post('/donors', form);
        setDonor(data);
        toast.success('Donor profile created!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: 60 }}></div>;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1><i className="fas fa-id-card"></i> Donor Profile</h1>
          <p>{donor ? 'Manage your donor information' : 'Register as a blood donor'}</p>
        </div>
      </div>

      <div className="container section">
        <div className="donor-profile-layout">
          <div className="card profile-form-card">
            <h2>{donor ? 'Update Profile' : 'Create Donor Profile'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Blood Group</label>
                <select
                  className="form-control"
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                >
                  {BLOOD_GROUPS.map((bg) => <option key={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>City / Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Your phone number"
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={form.isAvailable}
                    onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                  />
                  <span>I am currently available to donate</span>
                </label>
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : (
                  <><i className="fas fa-save"></i> {donor ? 'Update Profile' : 'Create Profile'}</>
                )}
              </button>
            </form>
          </div>

          {donor && (
            <div className="card profile-preview-card">
              <h2>Profile Preview</h2>
              <div className="profile-preview">
                <div className="preview-blood">{donor.bloodGroup}</div>
                <div className="preview-status">
                  <span className={`badge ${donor.isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {donor.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
                <div className="preview-details">
                  <div className="preview-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{donor.city}</span>
                  </div>
                  <div className="preview-item">
                    <i className="fas fa-phone"></i>
                    <span>{donor.contactNumber}</span>
                  </div>
                </div>
                <p className="preview-note">
                  <i className="fas fa-info-circle"></i>
                  This is how recipients see your profile when searching for donors.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorProfile;
