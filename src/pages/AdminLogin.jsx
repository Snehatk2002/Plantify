import { useState } from "react";

import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [form, setForm] =
    useState({
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    // ✅ ADMIN CHECK
    if (
      form.email ===
        "admin@gmail.com" &&
      form.password ===
        "admin123"
    ) {

      const admin = {
        email: form.email,
        role: "admin",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(admin)
      );

      localStorage.setItem(
        "role",
        "admin"
      );

      navigate("/admin");

    } else {

      setError(
        "Invalid admin credentials"
      );

    }
  };

  return (

    <div
      className="container-fluid d-flex justify-content-center align-items-center px-3"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
      }}
    >

      <div className="row justify-content-center w-100">

        <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">

          <div
            className="card shadow-lg border-0 p-4 p-md-5"
            style={{
              borderRadius: "20px",
            }}
          >

            {/* 🌿 HEADER */}
            <div className="text-center mb-4">

              <h1
                className="mb-3"
                style={{
                  fontSize: "55px",
                }}
              >
                🌿
              </h1>

              <h2 className="fw-bold">
                Admin Login
              </h2>

              <p className="text-muted">
                Welcome back Admin
              </p>

            </div>

            {/* ❌ ERROR */}
            {error && (

              <div className="alert alert-danger text-center">

                {error}

              </div>

            )}

            {/* 🌿 FORM */}
            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Admin Email"
                className="form-control mb-3 p-3"
                onChange={handleChange}
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-4 p-3"
                onChange={handleChange}
              />

              <button
                className="btn btn-success w-100 p-3 fw-bold"
              >
                🔐 Login as Admin
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );
}

export default AdminLogin;