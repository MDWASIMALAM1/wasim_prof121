import React from "react";

const Navbar = ({ darkMode, toggleDark }) => {
  return (
    <nav className={`navbar ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"}`}>
      <div className="container">
        <span className="navbar-brand">Profile Project</span>
        <button className="btn btn-outline-primary" onClick={toggleDark}>
          Toggle Dark Mode
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
