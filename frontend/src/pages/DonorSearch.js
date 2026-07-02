import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import './DonorSearch.css';

const BLOOD_GROUPS = ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const DonorSearch = () => {
  const [searchParams] = useSearchParams();
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    bloodGroup: searchParams.get('bloodGroup') || '',
    city: '',
    available: true,
  });

  const fetchDonors = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup;
      if (filters.city) params.city = filters.city;
      if (filters.available) params.available = 'true';
      const { data } = await API.get('/donors', { params });
      setDonors(data);
    } catch {
      setDonors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDonors();
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1><i className="fas fa-search"></i> Find Blood Donors</h1>
          <p>Search for donors by blood group, city, and availability</p>
        </div>
      </div>

      <div className="container section">
        <div className="search-card card mb-3">
          <form onSubmit={handleSearch} className="search-form">
            <div className="form-group">
              <label>Blood Group</label>
              <select
                className="form-control"
                value={filters.bloodGroup}
                onChange={(e) => setFilters({ ...filters, bloodGroup: e.target.value })}
              >
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>{bg || 'All Blood Groups'}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter city name"
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              />
            </div>
            <div className="form-group available-check">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.available}
                  onChange={(e) => setFilters({ ...filters, available: e.target.checked })}
                />
                <span>Available donors only</span>
              </label>
            </div>
            <button type="submit" className="btn btn-primary search-btn">
              <i className="fas fa-search"></i> Search
            </button>
          </form>
        </div>

        <div className="results-header">
          <h3>{donors.length} donor{donors.length !== 1 ? 's' : ''} found</h3>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : donors.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-user-slash"></i>
            <h3>No donors found</h3>
            <p>Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="donor-grid">
            {donors.map((donor) => (
              <div key={donor._id} className="donor-card card">
                <div className="donor-card-header">
                  <div className="blood-badge">{donor.bloodGroup}</div>
                  <span className={`badge ${donor.isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {donor.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
                <div className="donor-info">
                  <h3><i className="fas fa-user"></i> {donor.user?.name || 'Donor'}</h3>
                  <p><i className="fas fa-map-marker-alt"></i> {donor.city}</p>
                  <p><i className="fas fa-phone"></i> {donor.contactNumber}</p>
                </div>
                {donor.isAvailable && (
                  <a href={`tel:${donor.contactNumber}`} className="btn btn-primary btn-sm contact-btn">
                    <i className="fas fa-phone"></i> Contact Donor
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorSearch;
