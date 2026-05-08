import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark">

      <div className="container">

        {/* 🌿 LOGO */}
        <Link className="navbar-brand fw-bold" to="/">
          🌿 Plantify
        </Link>

        {/* 📱 MOBILE MENU BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 🌿 MENU */}
        <div
          className="collapse navbar-collapse"
          id="navbarMenu"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/plants">
                Plants
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                Cart
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/orders">
                Orders
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/plantcare">
                CareTips
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            {/* 🔐 AUTH */}
            {user ? (

              <li className="nav-item d-lg-flex align-items-lg-center ms-lg-3">

                <span className="text-white me-lg-2">
                  👋 {user.name?.split(" ")[0]}
                </span>

                <button
                  className="btn btn-sm btn-light mt-2 mt-lg-0"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </li>

            ) : (

              <li className="nav-item ms-lg-3">

                <Link
                  className="btn btn-sm btn-light mt-2 mt-lg-0"
                  to="/login"
                >
                  Login
                </Link>

              </li>

            )}

          </ul>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;