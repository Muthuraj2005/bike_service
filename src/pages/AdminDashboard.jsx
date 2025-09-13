import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/AdminDashboard.css";

const AdminPage = () => {
  const navigate = useNavigate();

  // Load staff from localStorage or default data
  const [staffList, setStaffList] = useState(() => {
    let savedList = JSON.parse(localStorage.getItem("staffList")) || [
      { name: "John Doe", email: "john@example.com", phone: "9876543210", address: "123 Main Street" },
      { name: "Jane Smith", email: "jane@example.com", phone: "9123456780", address: "456 Park Avenue" },
    ];

    // Ensure every staff has an email (fallback if missing)
    savedList = savedList.map(staff => ({
      ...staff,
      email: staff.email || "noemail@example.com"
    }));

    return savedList;
  });

  // Save to localStorage whenever staff changes
  useEffect(() => {
    localStorage.setItem("staffList", JSON.stringify(staffList));
  }, [staffList]);

  const handleLogout = () => {
    navigate("/"); // Redirect to login
  };

  // Remove a staff member
  const removeStaff = (index) => {
    const updatedList = staffList.filter((_, i) => i !== index);
    setStaffList(updatedList);
  };

  return (
    <div className="admin-page">
      {/* Navbar */}
      <nav className="navbar">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv9qtwwaNq-7GNwEoLzEhgzzlyQSjLjCKaHQ&s"
          alt="BikeCarePro Logo"
          className="logo"
        />
        <ul>
          <li><Link to="/admindashboard">Manage Staff</Link></li>
          <li><Link to="/manageusers">Manage Users</Link></li>
          <li><Link to="/staffadd">Staff Add</Link></li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Main Content */}
      <div className="admin-content">
        <h1>Staff Details</h1>
        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {staffList.map((staff, index) => (
              <tr key={index}>
                <td>{staff.name}</td>
                <td>{staff.email}</td>
                <td>{staff.phone}</td>
                <td>{staff.address}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => removeStaff(index)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;
