import { useNavigate } from "react-router-dom";

import {
  useContext,
  useState
} from "react";

import { CartContext } from "../context/CartContext";

import "../css/PlantCard.css";

function PlantCard({ plant }) {

  const navigate =
    useNavigate();

  const { addToCart } =
    useContext(CartContext);

  const [added, setAdded] =
    useState(false);

  const handleAdd = () => {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    // 🔒 LOGIN CHECK
    if (!user) {

      alert(
        "⚠️ Please login to add items to cart"
      );

      navigate("/login");

      return;
    }

    addToCart(plant);

    // ✅ FEEDBACK
    setAdded(true);

    setTimeout(() => {

      setAdded(false);

    }, 1500);

  };

  return (

    <div className="card plant-card h-100 shadow-sm border-0 position-relative">

      {/* 🌿 CATEGORY */}
      <span className="badge bg-success position-absolute top-0 start-0 m-2 px-3 py-2">

        {plant.category}

      </span>

      {/* 🌿 IMAGE */}
      <img
        src={plant.image}
        className="card-img-top img-fluid"
        alt={plant.name}
        style={{
          height: "250px",
          objectFit: "cover",
        }}
      />

      {/* 🌿 CONTENT */}
      <div className="card-body d-flex flex-column text-center">

        <h5 className="fw-bold mb-2">

          {plant.name}

        </h5>

        <p className="text-muted small flex-grow-1">

          {plant.description}

        </p>

        <h5 className="text-success fw-bold mb-2">

          ₹{plant.price}

        </h5>

        <p className="mb-3">

          ⭐ {plant.rating}

        </p>

        {/* 🌿 BUTTONS */}
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">

          {/* 👁 VIEW */}
          <button
            className="btn btn-outline-success px-4"
            onClick={() =>
              navigate(
                `/plants/${plant.id}`
              )
            }
          >
            View
          </button>

          {/* 🛒 ADD */}
          <button
            className={`btn ${
              added
                ? "btn-success"
                : "btn-dark"
            } px-4`}
            onClick={handleAdd}
          >

            {added
              ? "✔ Added"
              : "🛒 Add"}

          </button>

        </div>

      </div>

    </div>

  );
}

export default PlantCard;