import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../App.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddContact() {
  const nav = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
  });

  const insert = () => {
    axios.post("http://localhost:3000/persons", user);
    nav("/view");
  };

  return (
    <div className="add-container">
      <div className="form-card">
        <h2 className="text-center mb-4">Add Contact</h2>

        <input className="input-box"
          type="text"
          placeholder="Enter your Name"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input className="input-box"
          type="email"
          placeholder="Enter your Email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input className="input-box"
          type="tel"
          placeholder="Enter your Mobile"
          onChange={(e) => setUser({ ...user, mobile: e.target.value })}
        />

        <input className="input-box"
          type="text"
          placeholder="Enter your Course"
          onChange={(e) => setUser({ ...user, course: e.target.value })}
        />

        <button className="btn-add" onClick={insert}>
          Add Contact
        </button>
      </div>
    </div>
  );
}

export default AddContact;
