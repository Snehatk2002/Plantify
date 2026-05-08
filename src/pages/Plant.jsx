import {
  useEffect,
  useState,
} from "react";

import { getPlants } from "../services/api";

import PlantCard from "../components/PlantCard";

function Plants() {

  const [plants, setPlants] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [sort, setSort] =
    useState("");

  useEffect(() => {

    fetchPlants();

  }, []);

  const fetchPlants = async () => {

    const data =
      await getPlants();

    setPlants(data);

  };

  // FILTER + SEARCH
  let filteredPlants =
    plants.filter((plant) => {

      const matchesSearch =
        plant.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All"
          ? true
          : plant.category ===
            category;

      return (
        matchesSearch &&
        matchesCategory
      );

    });

  // SORTING
  if (sort === "priceLow") {

    filteredPlants.sort(
      (a, b) =>
        a.price - b.price
    );

  }

  if (sort === "priceHigh") {

    filteredPlants.sort(
      (a, b) =>
        b.price - a.price
    );

  }

  if (sort === "rating") {

    filteredPlants.sort(
      (a, b) =>
        b.rating - a.rating
    );

  }

  return (

    <div className="container py-5">

      <h2 className="text-center mb-5 fw-bold">
        🌿 Our Plants
      </h2>

      {/* SEARCH + FILTER */}
      <div className="row g-3 mb-4">

        {/* SEARCH */}
        <div className="col-12 col-md-4">

          <input
            type="text"
            placeholder="Search plants..."
            className="form-control shadow-sm"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        {/* CATEGORY */}
        <div className="col-12 col-md-4">

          <select
            className="form-select shadow-sm"
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >

            <option value="All">
              Select Category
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

        {/* SORT */}
        <div className="col-12 col-md-4">

          <select
            className="form-select shadow-sm"
            value={sort}
            onChange={(e) =>
              setSort(
                e.target.value
              )
            }
          >

            <option value="">
              Sort By
            </option>

            <option value="priceLow">
              Price: Low to High
            </option>

            <option value="priceHigh">
              Price: High to Low
            </option>

            <option value="rating">
              Rating
            </option>

          </select>

        </div>

      </div>

      {/* PLANTS */}
      <div className="row g-4">

        {filteredPlants.length ===
        0 ? (

          <div className="col-12">

            <h5 className="text-center">
              No plants found
            </h5>

          </div>

        ) : (

          filteredPlants.map(
            (plant) => (

              <div
                className="col-12 col-sm-6 col-lg-4"
                key={plant.id}
              >

                <PlantCard
                  plant={plant}
                />

              </div>

            )
          )

        )}

      </div>

    </div>

  );
}

export default Plants;