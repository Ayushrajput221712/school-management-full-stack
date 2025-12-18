import React from 'react';
import '../styles/Pages.css';

const About = () => {
  return (
    <div className="page-container">
      <h1>About Our School</h1>
      <div className="content">
        <section>
          <h2>Our Mission</h2>
          <p>
            We are dedicated to providing quality education and fostering the development
            of responsible, creative, and knowledgeable citizens. Our mission is to create
            an inclusive learning environment where every student can achieve their full potential.
          </p>
        </section>

        <section>
          <h2>Our Vision</h2>
          <p>
            To be a leading institution in providing holistic education that prepares
            students for success in a rapidly changing world. We aim to develop students
            who are not only academically excellent but also emotionally intelligent and
            socially responsible.
          </p>
        </section>

        <section>
          <h2>History</h2>
          <p>
            Founded in 1995, our school has been serving the community for nearly three decades.
            With a strong commitment to excellence, we have grown to become one of the most
            respected educational institutions in the region.
          </p>
        </section>

        <section>
          <h2>Our Facilities</h2>
          <ul>
            <li>Modern classrooms with smart boards</li>
            <li>Well-equipped science and computer labs</li>
            <li>Spacious library with digital resources</li>
            <li>Sports facilities including playground and gymnasium</li>
            <li>Auditorium for various events and programs</li>
            <li>Cafeteria with healthy meal options</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;
