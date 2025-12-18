import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <h1>Welcome, {user?.name}!</h1>
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Student Profile</h3>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Role:</strong> Student</p>
          </div>
          <div className="dashboard-card">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/admission">Apply for Admission</a></li>
              <li><a href="/academics">View Academics</a></li>
              <li><a href="/contact">Contact School</a></li>
            </ul>
          </div>
          <div className="dashboard-card">
            <h3>Important Information</h3>
            <ul>
              <li>Check admission status</li>
              <li>Review academic calendar</li>
              <li>Access school announcements</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
