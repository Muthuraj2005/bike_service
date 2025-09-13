import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/ManageUsers.css"; // make sure this path matches your project

const ManageUsers = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", contact: "9876543210", address: "New York, USA" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", contact: "8765432109", address: "London, UK" },
    { id: 3, name: "Michael Johnson", email: "michael@example.com", contact: "7654321098", address: "Sydney, Australia" },
  ]);

  const handleLogout = () => {
    // clear auth if you store any
    // localStorage.removeItem("authToken");
    navigate("/");
  };

  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="admin-page">
      {/* Navbar (same as AdminPage) */}
      <nav className="navbar">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv9qtwwaNq-7GNwEoLzEhgzzlyQSjLjCKaHQ&s"
          alt="BikeCarePro Logo"
          className="logo"
        />
        <ul className="nav-links">
          <li><Link to="/admindashboard">Manage Staff</Link></li>
          <li><Link to="/manageusers" className="active">Manage Users</Link></li>
          <li><Link to="/staffadd">Staff Add</Link></li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* PAGE WRAPPER - this is what creates the visual gap below the navbar */}
      <div className="page-wrapper">
        <div className="manage-users">
          <h1 className="manage-users-heading">Manage Users</h1>

          {/* optional sub-menu (if you use one) */}
          <div className="admin-menu">
            <button className="menu-btn active">All Users</button>
            <button className="menu-btn">Active</button>
            <button className="menu-btn">Blocked</button>
          </div>

          {/* table */}
          <table className="users-table">
            <thead>
              <tr>
                <th style={{width: '18%'}}>Name</th>
                <th style={{width: '28%'}}>Email</th>
                <th style={{width: '16%'}}>Contact</th>
                <th style={{width: '26%'}}>Address</th>
                <th style={{width: '12%'}}>Remove</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td className="break-word">{user.email}</td>
                    <td>{user.contact}</td>
                    <td className="break-word">{user.address}</td>
                    <td>
                      <button className="remove-btn" onClick={() => removeUser(user.id)}>Remove</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>No users available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
