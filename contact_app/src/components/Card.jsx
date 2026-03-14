import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Card() {
  const [user, setUser] = useState([]);
  const { id } = useParams();
  const nav = useNavigate();
  const home = () => {
    nav("/view");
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
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.mobile}</p>
      <p>{user.course}</p>
      <button onClick={home}>Back</button>
    </div>
  );
}

export default Card;
