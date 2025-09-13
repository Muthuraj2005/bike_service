import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import UserHome from './pages/UserHome';
import BikeService from './pages/BikeService';
import Bookingstatus from './pages/Bookingstatus';
import History from './pages/History';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsers from './pages/ManageUsers';
import StaffAdd from './pages/StaffAdd';
import StaffDashboard from './pages/StaffDashboard';
import StaffServices from './pages/StaffServices'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<UserHome />} />
        <Route path="/bikeservice" element={<BikeService />} />
        <Route path="/bookingstatus" element={<Bookingstatus />} />
        <Route path="/history" element={<History />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/manageusers" element={<ManageUsers />} />
        <Route path="/staffadd" element={<StaffAdd />} />
        <Route path="/staff-dashboard" element={<StaffDashboard />} /> 
        <Route path="/StaffServices" element={<StaffServices />} />
      </Routes>
    </Router>
  );
}

export default App;
