import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to School Management System</h1>
        <p>Manage admissions, academics, and communications efficiently</p>
        <div className="hero-buttons">
          <Link to="/admission" className="btn btn-primary">Apply for Admission</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
        </div>
      </section>

      <section className="features">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Easy Admission</h3>
            <p>Simple online admission process for new students</p>
          </div>
          <div className="feature-card">
            <h3>Academic Information</h3>
            <p>Access detailed information about our curriculum and classes</p>
          </div>
          <div className="feature-card">
            <h3>Contact Management</h3>
            <p>Easy way to reach out to the school administration</p>
          </div>
          <div className="feature-card">
            <h3>Secure Authentication</h3>
            <p>Your account is protected with JWT-based authentication</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
