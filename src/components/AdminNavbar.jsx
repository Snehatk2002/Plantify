import {
  Link,
  useNavigate
} from "react-router-dom";

function AdminNavbar() {

  const navigate =
    useNavigate();

  const handleLogout = () => {

    localStorage.removeItem(
      "user"
    );

    navigate("/login");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">

      <div className="container">

        {/* 🌿 LOGO */}
        <Link
          className="navbar-brand fw-bold text-white"
          to="/admin"
        >
          🛠 Admin Panel
        </Link>

        {/* 📱 MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNavbar"
        >

          <span className="navbar-toggler-icon"></span>

        </button>

        {/* 🌿 MENU */}
        <div
          className="collapse navbar-collapse"
          id="adminNavbar"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* 🌱 PLANTS */}
            <li className="nav-item">

              <Link
                className="nav-link text-white"
                to="/admin"
              >
                Plants
              </Link>

            </li>

            {/* 📦 ORDERS */}
            <li className="nav-item">

              <Link
                className="nav-link text-white"
                to="/admin-orders"
              >
                Orders
              </Link>

            </li>

            {/* 🚪 LOGOUT */}
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">

              <button
                className="btn btn-sm btn-light w-100"
                onClick={handleLogout}
              >
                Logout
              </button>

            </li>

          </ul>

        </div>

      </div>

    </nav>

  );
}

export default AdminNavbar;