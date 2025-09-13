import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/About.css';

const About = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redirect to login page
    navigate('/');
  };

  return (
    <div className="about">
      {/* ✅ Navbar same as UserHome */}
      <nav className="navbar">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv9qtwwaNq-7GNwEoLzEhgzzlyQSjLjCKaHQ&s"
          alt="BikeCarePro Logo"
          className="logo"
        />
        <ul>
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/bikeservice">Bike Service</Link></li>
          <li><Link to="/Bookingstatus">Booking Status</Link></li>
          <li><Link to="/history">Service & Payment History</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* ✅ Page Content */}
      <h1>About Us</h1>
     
      <section className="about-section">
        <h2>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" 
            alt="Award Icon" 
            className="icon-img" 
          /> 
          An Award Winning Company
        </h2>
        <p>
        Akash and Muthuraj are dynamic entrepreneurs in the Indian automobile industry, specializing
         in providing expert automobile repair solutions and business growth strategies for garages looking
          to achieve their full potential. Together, they form the driving force behind a fast-growing firm dedicated 
        to uplifting underperforming workshops through innovative service models and strategic partnerships.
Since 2014, Akash and Muthuraj have been collaborating with top automobile distributors and service providers,
 working alongside brands like Hero Motocorp, Honda Two Wheelers, Bajaj Auto, Maruti Suzuki, and Volkswagen. Their 
 mission is simple — to transform garages into high-performing, customer-trusted service hubs across India.

        </p>

        <h3>Award By ABP ASMITA</h3>
        <p>
        Team BikeCarePro, led by Akash and Muthuraj, was honored with the prestigious title 
        “Gujarat Na Anmol Ratna” (Priceless Gemstone of Gujarat) by the Home Minister of Gujarat,
         Mr. Harsh Sanghavi, on the leading Gujarati news channel ABP Asmita.
        </p>

        <h3>Corporate Programs</h3>
        <p>
          Corporate Programs are designed to provide solutions and train our company employees.
        </p>

        <h3>We are established in 2021</h3>

        <h2>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
            alt="Mission Icon" 
            className="icon-img" 
          /> 
          Our Mission
        </h2>
        <p>
          Our prime motto and mission at Doctor Garage is to offer the most honest and reliable automobile repairing and servicing contracts to our customers, creating an unmatched reputation and unbreakable bond of trust. 
          We strive to transform traditional methods of services into modern digital methods to offer the best bike services in the segment with low-cost maintenance and a full range of auto parts to our prospective customers.
        </p>

        <h2>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/709/709496.png" 
            alt="Vision Icon" 
            className="icon-img" 
          /> 
          Our Vision
        </h2>
        <p>
          At Doctor Garage – Automobile Franchise, our vision is to provide our clients with the best-in-class automobile services by offering quality, commitment, and innovation that always exceed their expectations. 
          We aim to build a standard and world-class two-wheeler service center that offers breathtaking services and a brand that will serve every customer tied with Dr. Garage. 
          We aspire to be the leading automobile service provider in India by providing exceptional services that stand out in the industry.
        </p>
      </section>
    </div>
  );
};

export default About;
