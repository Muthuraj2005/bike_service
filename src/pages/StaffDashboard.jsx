import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/StaffDashboard.css";

const StaffDashboard = () => {
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [processed, setProcessed] = useState(false);

  const handleLogout = () => {
    navigate("/");
  };

  useEffect(() => {
    const storedDataRaw = localStorage.getItem("bookingData");
    const prevDataRaw = localStorage.getItem("prevBookingData");
    let bookingProcessed = localStorage.getItem("bookingProcessed") === "true";

    if (!storedDataRaw) {
      // No booking data at all
      setBooking(null);
      setProcessed(false);
      return;
    }

    if (storedDataRaw !== prevDataRaw) {
      // New booking detected, reset processed flag
      localStorage.setItem("bookingProcessed", "false");
      bookingProcessed = false;
      localStorage.setItem("prevBookingData", storedDataRaw);
    }

    setProcessed(bookingProcessed);

    if (!bookingProcessed) {
      setBooking(JSON.parse(storedDataRaw));
    } else {
      setBooking(null);
    }
  }, []);

  const updateStatus = (status) => {
    // Update booking status
    localStorage.setItem("bookingStatus", status);

    // Mark booking as processed
    localStorage.setItem("bookingProcessed", "true");

    // Save current booking data as prevBookingData to track processed booking
    const currentBookingRaw = localStorage.getItem("bookingData");
    if (currentBookingRaw) {
      localStorage.setItem("prevBookingData", currentBookingRaw);
    }

    setBooking(null);
    setProcessed(true);

    alert(`Booking ${status}`);
  };

  return (
    <div className="staff-dashboard">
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

      {/* Requests Section */}
      <div className="staff-content">
        <h1>Customer Requests</h1>
        {booking ? (
          <table className="requests-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Area</th>
                <th>Service Type</th>
                <th>Bike Model</th>
                <th>Problem</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{booking.fullName}</td>
                <td>{booking.phone}</td>
                <td>{booking.area}</td>
                <td>{booking.serviceType}</td>
                <td>{booking.bikeModel}</td>
                <td>{booking.message}</td>
                <td>
                  <button
                    onClick={() => updateStatus("Approved")}
                    style={{ background: "green", color: "white", marginRight: "5px" }}
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus("Rejected")}
                    style={{ background: "red", color: "white" }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>{processed ? "Booking request processed." : "No booking requests."}</p>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;
