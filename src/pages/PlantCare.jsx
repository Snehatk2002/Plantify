import { useState } from "react";

function PlantCare() {

  const [category, setCategory] =
    useState("");

  const tipsData = {

    Indoor: [
      "💧 Water indoor plants 2-3 times a week.",
      "☀️ Keep near indirect sunlight.",
      "🍃 Clean leaves regularly.",
    ],

    Outdoor: [
      "☀️ Ensure full sunlight exposure.",
      "💧 Water daily during summer.",
      "🌱 Use compost for better growth.",
    ],

    Flowering: [
      "🌸 Use phosphorus-rich fertilizer.",
      "☀️ Keep in bright sunlight.",
      "💧 Avoid overwatering flowers.",
    ],

    Medicinal: [
      "🌿 Use organic soil and compost.",
      "💧 Water moderately.",
      "☀️ Keep in natural sunlight.",
    ],

  };

  return (

    <div className="container py-5">

      {/* TITLE */}
      <div className="text-center mb-5">

        <h2 className="fw-bold">
          🌿 Plant Care Tips
        </h2>

        <p className="text-muted">
          Learn how to keep your plants healthy and beautiful
        </p>

      </div>

      {/* CATEGORY SELECT */}
      <div className="row justify-content-center mb-5">

        <div className="col-12 col-sm-10 col-md-8 col-lg-6">

          <select
            className="form-select p-3 shadow-sm"
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >

            <option value="">
              Select Plant Category
            </option>

            <option value="Indoor">
              Indoor
            </option>

            <option value="Outdoor">
              Outdoor
            </option>

            <option value="Flowering">
              Flowering
            </option>

            <option value="Medicinal">
              Medicinal
            </option>

          </select>

        </div>

      </div>

      {/* TIPS */}
      {category && (

        <div className="row justify-content-center">

          <div className="col-12 col-md-10 col-lg-8">

            <div className="card shadow border-0 p-3 p-md-4">

              <h3 className="text-success mb-4 text-center text-md-start">

                🌱 {category} Plant Care Tips

              </h3>

              <ul className="list-group list-group-flush">

                {tipsData[category].map(
                  (tip, index) => (

                    <li
                      key={index}
                      className="list-group-item py-3 fs-6"
                    >

                      {tip}

                    </li>

                  )
                )}

              </ul>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}

export default PlantCare;