import React, { useState, useEffect } from 'react';
import { userAPI, admissionAPI, contactAPI } from '../api';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      if (activeTab === 'users') {
        const response = await userAPI.getAllUsers();
        setUsers(response.data.users);
      } else if (activeTab === 'admissions') {
        const response = await admissionAPI.getAdmissions();
        setAdmissions(response.data.admissions);
      } else if (activeTab === 'contacts') {
        const response = await contactAPI.getContacts();
        setContacts(response.data.contacts);
      }
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userAPI.deleteUser(id);
        setUsers(users.filter(u => u.id !== id));
      } catch (err) {
        setError('Failed to delete user');
      }
    }
  };

  const handleUpdateAdmissionStatus = async (id, status) => {
    try {
      await admissionAPI.updateAdmission(id, { status });
      setAdmissions(admissions.map(a => a._id === id ? { ...a, status } : a));
    } catch (err) {
      setError('Failed to update admission');
    }
  };

  const handleUpdateContactStatus = async (id, status) => {
    try {
      await contactAPI.updateContact(id, { status });
      setContacts(contacts.map(c => c._id === id ? { ...c, status } : c));
    } catch (err) {
      setError('Failed to update contact');
    }
  };

  return (
    <div className="admin-dashboard-container">
      <h1>Admin Dashboard</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-btn ${activeTab === 'admissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('admissions')}
        >
          Admissions
        </button>
        <button
          className={`tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          Contact Messages
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <p>Loading...</p>
        ) : activeTab === 'users' ? (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className={`role-badge ${user.role}`}>{user.role}</span></td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'admissions' ? (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Class</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {admissions.map(admission => (
                  <tr key={admission._id}>
                    <td>{admission.studentName}</td>
                    <td>{admission.email}</td>
                    <td>{admission.classApplyingFor}</td>
                    <td>
                      <span className={`status-badge ${admission.status.toLowerCase()}`}>
                        {admission.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={admission.status}
                        onChange={(e) => handleUpdateAdmissionStatus(admission._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map(contact => (
                  <tr key={contact._id}>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.subject}</td>
                    <td>
                      <span className={`status-badge ${contact.status.toLowerCase()}`}>
                        {contact.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={contact.status}
                        onChange={(e) => handleUpdateContactStatus(contact._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="New">New</option>
                        <option value="Read">Read</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
