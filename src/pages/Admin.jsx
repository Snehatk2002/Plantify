import { useEffect, useState } from "react";

import {
  getPlants,
  addPlant,
  deletePlant,
  updatePlant
} from "../services/api";

import AdminNavbar from "../components/AdminNavbar";

function Admin() {

  const [plants, setPlants] =
    useState([]);

  const [form, setForm] =
    useState({
      name: "",
      category: "",
      price: "",
      image: "",
      description: "",
      rating: ""
    });

  const [editId, setEditId] =
    useState(null);

  useEffect(() => {

    fetchPlants();

  }, []);

  const fetchPlants = async () => {

    const data =
      await getPlants();

    setPlants(data);

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    // ✅ validation
    if (
      !form.name ||
      !form.category ||
      !form.price
    ) {

      alert(
        "Fill required fields"
      );

      return;
    }

    if (editId) {

      await updatePlant(
        editId,
        form
      );

      setEditId(null);

    } else {

      await addPlant({
        ...form,
        id: Date.now()
      });

    }

    setForm({
      name: "",
      category: "",
      price: "",
      image: "",
      description: "",
      rating: ""
    });

    fetchPlants();

  };

  const handleEdit = (
    plant
  ) => {

    setForm(plant);

    setEditId(plant.id);

  };

  const handleDelete = async (
    id
  ) => {

    await deletePlant(id);

    fetchPlants();

  };

  return (

    <>

      {/* 🌿 NAVBAR */}
      <AdminNavbar />

      <div className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          🌿 Admin Panel
        </h2>

        {/* 🌿 FORM */}
        <div className="row justify-content-center mb-5">

          <div className="col-12 col-md-10 col-lg-8">

            <div className="card shadow border-0 p-4">

              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  <div className="col-12 col-md-6">

                    <input
                      name="name"
                      placeholder="Plant Name"
                      onChange={handleChange}
                      value={form.name}
                      className="form-control"
                    />

                  </div>

                  <div className="col-12 col-md-6">

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="form-select"
                    >

                      <option value="">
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

                  <div className="col-12 col-md-6">

                    <input
                      name="price"
                      placeholder="Price"
                      onChange={handleChange}
                      value={form.price}
                      className="form-control"
                    />

                  </div>

                  <div className="col-12 col-md-6">

                    <input
                      name="rating"
                      placeholder="Rating"
                      onChange={handleChange}
                      value={form.rating}
                      className="form-control"
                    />

                  </div>

                  <div className="col-12">

                    <input
                      name="image"
                      placeholder="Image URL"
                      onChange={handleChange}
                      value={form.image}
                      className="form-control"
                    />

                  </div>

                  <div className="col-12">

                    <textarea
                      name="description"
                      placeholder="Description"
                      rows="3"
                      onChange={handleChange}
                      value={form.description}
                      className="form-control"
                    ></textarea>

                  </div>

                  <div className="col-12">

                    <button className="btn btn-success w-100 py-2 fw-bold">

                      {editId
                        ? "Update Plant"
                        : "Add Plant"}

                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

        {/* 🌿 LIST */}
        <div className="row g-4">

          {plants.map((plant) => (

            <div
              key={plant.id}
              className="col-12"
            >

              <div className="card shadow-sm border-0 p-3">

                <div className="row align-items-center g-3">

                  {/* IMAGE */}
                  <div className="col-12 col-sm-3 col-md-2">

                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="img-fluid rounded w-100"
                      style={{
                        height: "120px",
                        objectFit: "cover"
                      }}
                    />

                  </div>

                  {/* DETAILS */}
                  <div className="col-12 col-sm-6 col-md-7">

                    <h5 className="fw-bold">
                      {plant.name}
                    </h5>

                    <p className="mb-1">
                      🌿 {plant.category}
                    </p>

                    <p className="mb-1">
                      💰 ₹{plant.price}
                    </p>

                    <p className="mb-1">
                      ⭐ {plant.rating}
                    </p>

                    <small className="text-muted">
                      {plant.description}
                    </small>

                  </div>

                  {/* BUTTONS */}
                  <div className="col-12 col-sm-3 col-md-3">

                    <div className="d-grid gap-2">

                      <button
                        className="btn btn-warning"
                        onClick={() =>
                          handleEdit(plant)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          handleDelete(
                            plant.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </>

  );
}

export default Admin;