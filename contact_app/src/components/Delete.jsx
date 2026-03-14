import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
function Delete() {
  const { id } = useParams();
  const nav = useNavigate();

  const del = () => {
    axios.delete(`http://localhost:3000/persons/${id}`);
    nav("/delete");
  };
  return (
    <div>
      <button onClick={del}>Confirm Delete</button>
    </div>
  );
}

export default Delete;
