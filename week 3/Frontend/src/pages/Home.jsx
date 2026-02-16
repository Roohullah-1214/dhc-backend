import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearUser } from "../redux/authSlice";
import AddProductForm from "./AddProductForm";


const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);

  const handleLogout = async () => {
    await fetch("http://localhost:5000/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    dispatch(clearUser());
    navigate("/login");
  };

  return (
    <div className="home-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Welcome to Our Store</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 20px",
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Logout
        </button>
      </div>

      <div className="home-actions">
        <button
          className="home-btn"
          onClick={() => navigate("/products")}
        >
          View Products
        </button>

        <button
          className="home-btn secondary"
          onClick={() => setShowForm(!showForm)}
        >
          Add New Product
        </button>
      </div>

      {showForm && <AddProductForm />}
    </div>
  );
};

export default Home;
