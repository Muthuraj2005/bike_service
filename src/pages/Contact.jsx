import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/Contact.css';

const Contact = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redirect to login page
    navigate('/');
  };

  return (
    <>
      {/* Navbar */}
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

      {/* Contact Form Section */}
      <div className="contact">
        <h1>CONTACT US</h1>
        <p className="subtitle">FEEL FREE TO MAKE A CALL REQUEST NOW</p>

        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <div className="form-row">
            <input type="email" placeholder="Email address" required />
            <input type="tel" placeholder="Phone number" required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="City Name" required />
            <input type="text" placeholder="State Name" required />
          </div>
          <textarea placeholder="Write Message" rows="5" required></textarea>
          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>

      {/* Contact Info Section */}
      <div className="contact-info">
        <h2>Contact Us</h2>
        <p>
          Need help or have questions? Reach out to <strong>BikeCarePro</strong> – 
          Akash and Muthuraj’s trusted bike service brand – at 
          <strong> +91 12345 67890</strong> or email <strong>support@bikecarepro.in</strong>.
          Our team is available 7 days a week to assist you.
        </p>
      </div>
    </>
  );
};

export default Contact;
