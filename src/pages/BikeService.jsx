import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // ✅ ADDED useNavigate
import '../css/UserHome.css';
import '../css/BikeService.css';

const BikeService = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate
  const handleLogout = () => {
    // Redirect to login page
    navigate('/');
  };
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    state: '',
    city: '',
    area: '',
    serviceType: '',
    bikeModel: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    alert('Service booked successfully!');
  
    // ✅ Save to localStorage
    localStorage.setItem('bookingData', JSON.stringify(formData));
  
    // ✅ Reset the form
    setFormData({
      fullName: '',
      phone: '',
      state: '',
      city: '',
      area: '',
      serviceType: '',
      bikeModel: '',
      message: '',
    });
  };

  const services = [
    { type: "Engine Repair", price: "₹1200", time: "3 hours" },
    { type: "Water Wash", price: "₹150", time: "30 minutes" },
    { type: "General Service", price: "₹500", time: "1.5 hours" },
    { type: "Electrical Repair", price: "₹800", time: "2 hours" },
    { type: "Other", price: "₹400+", time: "Varies" },
  ];

  return (
    <div className="bike-service">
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

      {/* Service Booking Form */}
      <div className="booking-form">
        <h2>Book a Service</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="area"
            placeholder="Area"
            value={formData.area}
            onChange={handleChange}
            required
          />
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            required
          >
            <option value="">Select Service Type</option>
            {services.map((service, index) => (
              <option key={index} value={service.type}>
                {service.type}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="bikeModel"
            placeholder="Bike Model"
            value={formData.bikeModel}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Write a problem..."
            value={formData.message}
            onChange={handleChange}
            rows="4"
          ></textarea>
          <button type="submit">Book Now</button>
        </form>
      </div>
      {/* Services Table */}
      <div className="services-table">
        <h2>Our Services</h2>
        <table>
          <thead>
            <tr>
              <th>Service Type</th>
              <th>Price</th>
              <th>Estimated Time</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={index}>
                <td>{service.type}</td>
                <td>{service.price}</td>
                <td>{service.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BikeService;