import React from "react";
import {
  FaPlus,
  FaSignInAlt,
  FaTruck,
  FaUserPlus,
  FaUserShield,
  FaUtensils,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/layout.css";

const PublicLayout = ({ children }) => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="#">
            <FaUtensils className="me-1"></FaUtensils>Food Ordering System
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item active">
                <Link className="nav-link" to="/">
                  <FaUtensils className="me-1"></FaUtensils>Menu
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <FaTruck className="me-1"></FaTruck>Track
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <FaUserPlus className="me-1"></FaUserPlus>Register
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <FaSignInAlt className="me-1"></FaSignInAlt>Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#">
                  <FaUserShield className="me-1"></FaUserShield>Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div>{children}</div>
      <footer className="text-center py-3">
        <div className="container">
          <p>&copy; 2026 Food Ordering System. All rights reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
