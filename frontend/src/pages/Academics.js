import React, { useEffect, useState } from 'react';
import { academicAPI } from '../api';
import '../styles/Pages.css';

const Academics = () => {
  const [academics, setAcademics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAcademics = async () => {
      try {
        const response = await academicAPI.getAcademics();
        setAcademics(response.data.academics);
      } catch (err) {
        setError('Failed to load academics information');
      } finally {
        setLoading(false);
      }
    };

    fetchAcademics();
  }, []);

  if (loading) return <div className="page-container">Loading...</div>;
  if (error) return <div className="page-container error-message">{error}</div>;

  return (
    <div className="page-container">
      <h1>Academics</h1>
      <div className="content">
        {academics.length === 0 ? (
          <p>No academic information available yet.</p>
        ) : (
          <div className="academics-grid">
            {academics.map((academic) => (
              <div key={academic._id} className="class-card">
                <h3>{academic.className}</h3>
                <p><strong>Curriculum:</strong> {academic.curriculum}</p>
                <div className="subjects-list">
                  <h4>Subjects:</h4>
                  <ul>
                    {academic.subjects.map((subject, idx) => (
                      <li key={idx}>{subject}</li>
                    ))}
                  </ul>
                </div>
                {academic.teachers.length > 0 && (
                  <div className="subjects-list">
                    <h4>Teachers:</h4>
                    <ul>
                      {academic.teachers.map((teacher, idx) => (
                        <li key={idx}>{teacher}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Academics;
