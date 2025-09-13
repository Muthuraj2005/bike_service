import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../css/AdminDashboard.css";

const StaffAdd = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const newStaff = { name, email, phone, address, password };

    // Save to "staff" for login
    const storedStaff = JSON.parse(localStorage.getItem("staff")) || [];
    localStorage.setItem("staff", JSON.stringify([...storedStaff, newStaff]));

    // Also save to "staffList" for admin dashboard display
    const staffList = JSON.parse(localStorage.getItem("staffList")) || [];
    localStorage.setItem("staffList", JSON.stringify([...staffList, newStaff]));

    alert("Staff added successfully!");
    navigate("/admindashboard");
  };

  return (
    <div className="admin-page">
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
        <button className="logout-btn" onClick={() => navigate("/")}>Logout</button>
      </nav>

      <div className="admin-content">
        <h1>Add Staff</h1>
        <form onSubmit={handleSubmit} className="staff-form">
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email ID" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          <button type="submit">Add Staff</button>
        </form>
      </div>
    </div>
  );
};

export default StaffAdd;
