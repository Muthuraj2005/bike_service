import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/StaffServices.css";

const StaffServices = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // go back to login
  };

  // Example static data — replace with API call later
  const serviceHistory = [
    { customerName: "John Doe", date: "2025-08-01", serviceType: "Full Bike Service", amount: 1200 },
    { customerName: "Ayesha Khan", date: "2025-07-28", serviceType: "Oil Change", amount: 500 },
    { customerName: "Ravi Kumar", date: "2025-07-15", serviceType: "Brake Repair", amount: 800 }
  ];

  return (
    <div className="staff-services-page">
      {/* Navbar */}
      <nav className="navbar">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv9qtwwaNq-7GNwEoLzEhgzzlyQSjLjCKaHQ&s"
          alt="BikeCarePro Logo"
          className="logo"
        />

        <ul>
          <li><Link to="/staff-dashboard">Requests</Link></li>
          <li><Link to="/staffservices">Services</Link></li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Service History Table */}
      <div className="staff-services">
        <h2>Old Service History</h2>
        <table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Date of Service</th>
              <th>Service Type</th>
              <th>Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {serviceHistory.map((service, index) => (
              <tr key={index}>
                <td>{service.customerName}</td>
                <td>{service.date}</td>
                <td>{service.serviceType}</td>
                <td>{service.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffServices;
