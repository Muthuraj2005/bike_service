import React from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import "../css/UserHome.css";

const UserHome = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redirect to login page
    navigate('/');
  };

  return (
    <div className="user-home">
      <nav className="navbar">
        {/* ✅ Logo added here */}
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

      <header className="hero">
        <div className="hero-content">
          <h2>Welcome to BikeCarePro</h2>
          <p>Your trusted partner for professional bike servicing.</p>
        </div>
      </header>

      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">

          <div className="card">
            <img src="https://artofmotorcycles.co/storage/2019/04/25006304_1767137420247178_5014289024324468736_n.jpg" alt="General Service" />
            <h3>General Service</h3>
            <p>
              Full bike inspection and lubrication.<br />
              Brake, chain, and clutch adjustments.<br />
              Oil top-up and air pressure check.<br />
              Ideal for regular maintenance needs.<br />
              Keeps your ride safe and smooth.
            </p>
          </div>

          <div className="card">
            <img src="https://5.imimg.com/data5/VQ/LS/MY-31104281/bike-engine-repairing-services-500x500.jpg" alt="Engine Repair" />
            <h3>Engine Repair</h3>
            <p>
              Diagnose and repair engine issues.<br />
              Includes piston, valve, and spark plug work.<br />
              Improves fuel efficiency and performance.<br />
              Handled by experienced technicians.<br />
              Reliable service with genuine parts.
            </p>
          </div>

          <div className="card">
            <img src="https://i.pinimg.com/1200x/55/1a/19/551a19b3a6215adb6d067f2cfd5a7637.jpg" alt="Water Wash" />
            <h3>Water Wash</h3>
            <p>
              High-pressure water cleaning service.<br />
              Removes dirt, oil, and road grime.<br />
              Safe for all bike finishes.<br />
              Quick drying and polish included.<br />
              Keeps your bike looking brand new.
            </p>
          </div>

          <div className="card">
            <img src="https://st3.depositphotos.com/2793495/31711/i/450/depositphotos_317119080-stock-photo-electrician-repairing-motorcycle-wiring.jpg" alt="Electrical Repair" />
            <h3>Electrical Repair</h3>
            <p>
              Repair of lights, indicators, and wiring.<br />
              Battery check and replacement.<br />
              Solves starting and charging issues.<br />
              Precision diagnostic tools used.<br />
              Prevents on-road electrical failures.
            </p>
          </div>

          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4gkZZxnSGpLK4Cp8984lUMHURiLXYRddfQ&s" alt="Tyre Replacement" />
            <h3>Tyre Replacement</h3>
            <p>
              Branded tyres for all bike types.<br />
              Balancing and alignment included.<br />
              Grip and safety-focused options.<br />
              Puncture-resistant solutions available.<br />
              Smooth rides guaranteed.
            </p>
          </div>

          <div className="card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDW8oQvVdAwffiAB4pKUlrZtMZfW3dLIDxmg&s" alt="Oil Change" />
            <h3>Oil Change</h3>
            <p>
              Full engine oil drain and refill.<br />
              Use of top-quality oil brands.<br />
              Keeps engine running cooler.<br />
              Reduces friction and wear.<br />
              Boosts mileage and longevity.
            </p>
          </div>

          <div className="card">
            <img src="https://cdn.riderly.com/storage/media/img/bikes/Yamaha__Fz16.png" alt="Pickup & Drop" />
            <h3>Pickup & Drop</h3>
            <p>
              Hassle-free doorstep service.<br />
              Safe transport of your bike.<br />
              Saves your time and effort.<br />
              Live updates on service status.<br />
              Available for all services.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default UserHome;
