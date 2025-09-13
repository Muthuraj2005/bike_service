import React from 'react';
import { Link, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import '../css/History.css';

const History = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redirect to login page
    navigate('/');
  };
  const serviceHistory = [
    {
      date: '2025-07-25',
      serviceType: 'Engine Repair',
      bikeModel: 'Yamaha R15',
      amountPaid: '₹1200',
      status: 'Completed',
    },
    {
      date: '2025-07-10',
      serviceType: 'Water Wash',
      bikeModel: 'Honda Activa',
      amountPaid: '₹150',
      status: 'Completed',
    },
    {
      date: '2025-06-30',
      serviceType: 'General Service',
      bikeModel: 'Bajaj Pulsar 150',
      amountPaid: '₹500',
      status: 'Completed',
    },
  ];

  return (
    <div className="history">
      {/* ✅ Navigation Bar */}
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

      <h1>Service & Payment History</h1>
      <p className="history-intro">
        View a complete record of your past bike services, payments made, and upcoming maintenance reminders.
        Transparency and trust are our top priorities.
      </p>

      {/* ✅ Service History Table */}
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Service Type</th>
            <th>Bike Model</th>
            <th>Amount Paid</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {serviceHistory.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.serviceType}</td>
              <td>{item.bikeModel}</td>
              <td>{item.amountPaid}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
