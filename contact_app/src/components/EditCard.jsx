import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditCard() {
  const [user, setUser] = useState([]);
  const { id } = useParams();
  const nav = useNavigate();

  const update = () => {
    axios.put(`http://localhost:3000/persons/${id}`, user);
    nav("/update");
  };

  useEffect(() => {
    axios
      .get(`http://localhost:3000/persons/${id}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className="card col-4">
      <input
        type="text"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />
      <input
        type="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
      <input
        type="tel"
        value={user.mobile}
        onChange={(e) => setUser({ ...user, mobile: e.target.value })}
      />
      <input
        type="text"
        value={user.course}
        onChange={(e) => setUser({ ...user, course: e.target.value })}
      />
      <button onClick={update}>update</button>
    </div>
  );
}

export default EditCard;
