import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import { getPlantById } from "../services/api";

function PlantDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [plant, setPlant] =
    useState(null);

  useEffect(() => {

    fetchPlant();

  }, []);

  const fetchPlant = async () => {

    const data =
      await getPlantById(id);

    setPlant(data);

  };

  // 🌿 BUY NOW
  const handleBuyNow = () => {

    navigate("/checkout", {

      state: {

        buyNowItem: {

          ...plant,

          qty: 1,

        },

      },

    });

  };

  // 🌿 LOADING
  if (!plant)

    return (

      <div className="container py-5 text-center">

        <h5>Loading...</h5>

      </div>

    );

  return (

    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-12 col-xl-10">

          <div className="card border-0 shadow-lg p-3 p-md-4">

            <div className="row g-4 align-items-center">

              {/* 🌿 IMAGE */}
              <div className="col-12 col-lg-6 text-center">

                <img
                  src={plant.image}
                  className="img-fluid rounded shadow"
                  alt={plant.name}
                  style={{
                    width: "100%",
                    maxHeight: "500px",
                    objectFit: "cover",
                  }}
                />

              </div>

              {/* 🌿 DETAILS */}
              <div className="col-12 col-lg-6">

                <span className="badge bg-success mb-3 px-3 py-2">

                  {plant.category}

                </span>

                <h2 className="fw-bold mb-3">

                  {plant.name}

                </h2>

                <p className="text-muted mb-4">

                  {plant.description}

                </p>

                <div className="mb-3">

                  <h4 className="text-success fw-bold">

                    ₹{plant.price}

                  </h4>

                </div>

                <div className="mb-4">

                  <p className="mb-2">

                    <strong>
                      Category:
                    </strong>{" "}

                    {plant.category}

                  </p>

                  <p className="mb-2">

                    <strong>
                      Rating:
                    </strong>{" "}

                    ⭐ {plant.rating}

                  </p>

                </div>

                {/* 🌿 BUTTONS */}
                <div className="d-grid d-sm-flex gap-3">

                  <button
                    className="btn btn-success px-4 py-2"
                    onClick={handleBuyNow}
                  >
                    🛒 Buy Now
                  </button>

                  <button
                    className="btn btn-outline-dark px-4 py-2"
                    onClick={() =>
                      navigate("/plants")
                    }
                  >
                    ⬅ Back
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default PlantDetails;