import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewContact({ search }) {
  const [posts, setPost] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/persons")
      .then((response) => setPost(response.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="view-container">
      <h1 className="heading">Information View Table</h1>

      <table className="styled-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Course</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {posts
            .filter((post) =>
              post.name.toLowerCase().includes(search.toLowerCase()),
            )
            .map((post) => (
              <tr key={post.id}>
                <td>{post.name}</td>
                <td>{post.email}</td>
                <td>{post.mobile}</td>
                <td>{post.course}</td>
                <td>
                  <Link to={`/card/${post.id}`}>View</Link>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewContact;
