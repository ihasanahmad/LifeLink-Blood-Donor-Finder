import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const Home = () => (
  <div>
    {/* Hero */}
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>
            <i className="fas fa-tint"></i> LifeLink
          </h1>
          <h2>Connecting Blood Donors with Those in Need</h2>
          <p>
            Find blood donors quickly in emergency situations. Register as a donor
            and help save lives in your community.
          </p>
          <div className="hero-btns">
            <Link to="/donors" className="btn btn-primary">
              <i className="fas fa-search"></i> Find Donors
            </Link>
            <Link to="/register" className="btn btn-outline-white">
              <i className="fas fa-heart"></i> Become a Donor
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blood-drop">
            <i className="fas fa-tint"></i>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <i className="fas fa-users"></i>
            <h3>500+</h3>
            <p>Registered Donors</p>
          </div>
          <div className="stat-card">
            <i className="fas fa-heartbeat"></i>
            <h3>1200+</h3>
            <p>Lives Saved</p>
          </div>
          <div className="stat-card">
            <i className="fas fa-city"></i>
            <h3>50+</h3>
            <p>Cities Covered</p>
          </div>
          <div className="stat-card">
            <i className="fas fa-exclamation-circle"></i>
            <h3>24/7</h3>
            <p>Emergency Support</p>
          </div>
        </div>
      </div>
    </section>

    {/* Blood Groups */}
    <section className="section">
      <div className="container">
        <h2 className="section-title">Find Donors by Blood Group</h2>
        <div className="blood-group-grid">
          {BLOOD_GROUPS.map((bg) => (
            <Link key={bg} to={`/donors?bloodGroup=${bg}`} className="blood-group-card">
              <span className="blood-group-label">{bg}</span>
              <span className="blood-group-text">Find Donors</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* How it Works */}
    <section className="how-section">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon"><i className="fas fa-user-plus"></i></div>
            <h3>1. Register</h3>
            <p>Create your account and set up your donor profile with blood group and location.</p>
          </div>
          <div className="step-card">
            <div className="step-icon"><i className="fas fa-search"></i></div>
            <h3>2. Search</h3>
            <p>Recipients search for available donors by blood group and city.</p>
          </div>
          <div className="step-card">
            <div className="step-icon"><i className="fas fa-phone"></i></div>
            <h3>3. Connect</h3>
            <p>Contact the donor directly and arrange the blood donation.</p>
          </div>
          <div className="step-card">
            <div className="step-icon"><i className="fas fa-heart"></i></div>
            <h3>4. Save Lives</h3>
            <p>Your donation makes a life-saving difference for someone in need.</p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="cta-section">
      <div className="container cta-inner">
        <h2>Emergency Blood Needed?</h2>
        <p>Post an emergency request and reach donors in your area immediately.</p>
        <Link to="/emergency" className="btn btn-white">
          <i className="fas fa-exclamation-triangle"></i> Post Emergency Request
        </Link>
      </div>
    </section>
  </div>
);

export default Home;
