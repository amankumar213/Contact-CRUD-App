import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function DeleteContact() {
  // step 1
  const [posts, setPosts] = useState([]);

  // step 2
  useEffect(() => {
    axios
      .get("http://localhost:3000/persons")
      .then((res) => {
        setPosts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // step 3
  const list = posts.map((post) => (
    <tr key={post.id}>
      <td>{post.name}</td>
      <td>{post.email}</td>
      <td>{post.mobile}</td>
      <td>{post.course}</td>
      <td>
        <Link to={`/delete/${post.id}`}>delete</Link>
      </td>
    </tr>
  ));

  return (
    <div className="delete-container">
      <h1 className="delete-heading">Information Delete Table</h1>

      <div className="delete-table-box">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{list}</tbody>
        </table>
      </div>
    </div>
  );
}

export default DeleteContact;
