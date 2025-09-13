import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/BookingStatus.css";

const BookingStatus = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [status, setStatus] = useState("Pending"); // default status

  const handleLogout = () => {
    navigate("/");
  };

  useEffect(() => {
    const storedDataRaw = localStorage.getItem("bookingData");
    const prevDataRaw = localStorage.getItem("prevBookingData");

    if (!storedDataRaw) {
      // No booking data
      setFormData(null);
      setStatus("Pending");
      localStorage.removeItem("bookingStatus");
      localStorage.removeItem("prevBookingData");
      return;
    }

    const storedData = JSON.parse(storedDataRaw);

    // Compare current and previous booking data as JSON strings
    if (storedDataRaw !== prevDataRaw) {
      // New booking data detected
      setFormData(storedData);
      setStatus("Pending");
      localStorage.setItem("bookingStatus", "Pending");
      localStorage.setItem("prevBookingData", storedDataRaw);
    } else {
      // Same booking data as before — keep existing status
      const storedStatus = localStorage.getItem("bookingStatus") || "Pending";
      setFormData(storedData);
      setStatus(storedStatus);
    }
  }, []);

  // Poll localStorage every 2 seconds for status updates
  useEffect(() => {
    const interval = setInterval(() => {
      const storedStatus = localStorage.getItem("bookingStatus") || "Pending";
      setStatus((prev) => (prev !== storedStatus ? storedStatus : prev));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="booking-status-page">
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
          <li><Link to="/bookingstatus">Booking Status</Link></li>
          <li><Link to="/history">Service & Payment History</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Booking Details */}
      <div className="booking-status">
        <h2>Booking Confirmation</h2>
        {formData ? (
          <table className="status-table">
            <tbody>
              <tr><td><strong>Name:</strong></td><td>{formData.fullName}</td></tr>
              <tr><td><strong>Phone:</strong></td><td>{formData.phone}</td></tr>
              <tr><td><strong>State:</strong></td><td>{formData.state}</td></tr>
              <tr><td><strong>City:</strong></td><td>{formData.city}</td></tr>
              <tr><td><strong>Area:</strong></td><td>{formData.area}</td></tr>
              <tr><td><strong>Service Type:</strong></td><td>{formData.serviceType}</td></tr>
              <tr><td><strong>Bike Model:</strong></td><td>{formData.bikeModel}</td></tr>
              <tr><td><strong>Problem:</strong></td><td>{formData.message}</td></tr>
              <tr>
                <td><strong>Status:</strong></td>
                <td className={`status ${status.toLowerCase()}`}>{status}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>No booking data available.</p>
        )}
      </div>
    </div>
  );
};

export default BookingStatus;
