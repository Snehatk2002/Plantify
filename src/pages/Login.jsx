import {
  useState,
  useContext,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import { loginUser } from "../services/api";

import { AuthContext } from "../context/AuthContext";

import "../css/Login.css";

function Login() {
  const navigate = useNavigate();

  const { login } =
    useContext(AuthContext);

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

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (
      !form.email ||
      !form.password
    ) {
      setError(
        "All fields are required"
      );

      return;
    }

    try {
      const data = await loginUser(
        form.email,
        form.password
      );

      if (data.length > 0) {

        // ADD USER ROLE
        const loggedUser = {
          ...data[0],
          role: "user",
        };

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(loggedUser)
        );

        // AUTH CONTEXT
        login(loggedUser);

        // REDIRECT
        navigate("/");

      } else {
        setError(
          "Invalid email or password"
        );
      }

    } catch {
      setError(
        "Something went wrong!"
      );
    }
  };

  return (
    <div className="login-bg">

      <div className="auth-card">

        <h2 className="text-center mb-4">
          🌿 Login
        </h2>

        {error && (
          <p className="text-danger text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <input
            name="email"
            placeholder="Enter Email"
            className="form-control mb-3"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Enter Password"
            className="form-control mb-3"
            value={form.password}
            onChange={handleChange}
          />

          <button className="btn btn-plant w-100">
            Login
          </button>

        </form>

        <p className="text-center mt-3">

          Don’t have an account?{" "}

          <Link to="/register">
            Register
          </Link>

        </p>

        <button
          className="btn btn-dark mt-3 w-100"
          onClick={() =>
            navigate("/admin-login")
          }
        >
          Admin Panel
        </button>

      </div>

    </div>
  );
}

export default Login;