import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, checkUserExists } from "../services/api";
import "../css/Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (form.name.length < 3) return "Name must be at least 3 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Invalid email";
    if (!/^[0-9]{10}$/.test(form.phone)) return "Phone must be 10 digits";
    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/.test(form.password))
      return "Password must contain uppercase, lowercase, number";
    if (form.password !== form.confirmPassword)
      return "Passwords do not match";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const existing = await checkUserExists(form.email);

      if (existing.length > 0) {
        setError("User already exists!");
        return;
      }

      await registerUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      });

      alert("Signup successful!");
      navigate("/login");

    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className="register-bg">
      <div className="auth-card">

        <h2 className="text-center mb-4">🌿 Register</h2>

        {error && <p className="text-danger text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Enter Name"
            className="form-control mb-2"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Enter Email"
            className="form-control mb-2"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Enter Phone"
            className="form-control mb-2"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Enter Password"
            className="form-control mb-2"
            value={form.password}
            onChange={handleChange}
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            className="form-control mb-3"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          <button className="btn btn-plant w-100">
            Register
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;