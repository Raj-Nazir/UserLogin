import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Layout = ({ children }) => {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">MyApp</div>
        <div className="nav-links">
          <Link
            to="/home"
            className={`nav-tab ${location.pathname === "/home" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/profile"
            className={`nav-tab ${location.pathname === "/profile" ? "active" : ""}`}
          >
            Profile
          </Link>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>
      <main className="content">{children}</main>
    </div>
  );
};

export default Layout;
