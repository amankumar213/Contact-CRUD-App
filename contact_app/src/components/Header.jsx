import React from "react";
import { Link, NavLink } from "react-router-dom";
import "../App.css";

function Header({ setSearch }) {
  return (
    <nav className="custom-navbar fixed-top">
      <div className="container nav-inner">
        <Link className="brand" to="/">
          ContactApp
        </Link>

        <div className="nav-links">
          <NavLink className="menu" to="/">
            Home
          </NavLink>
          <NavLink className="menu" to="/insert">
            AddContact
          </NavLink>
          <NavLink className="menu" to="/view">
            ViewContact
          </NavLink>
          <NavLink className="menu" to="/update">
            UpdateContact
          </NavLink>
          <NavLink className="menu" to="/delete">
            DeleteContact
          </NavLink>
        </div>

        <div className="searchBox">
          <input
            type="search"
            placeholder="Search contact..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
}

export default Header;
