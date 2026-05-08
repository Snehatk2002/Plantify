import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Plants from "./pages/Plant";
import PlantDetails from "./pages/PlantDetails";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Cart from "./pages/Cart";
import Checkout from "./pages/CheckOut";
import Orders from "./pages/Orders";
import AdminOrders from "./pages/AdminOrders";
import About from "./pages/About";
import PlantCare from "./pages/PlantCare";

function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname ===
      "/login" ||
    location.pathname ===
      "/register" ||
    location.pathname ===
      "/admin-login" ||
    location.pathname ===
      "/admin" ||
    location.pathname ===
      "/admin-orders";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/plants"
          element={<Plants />}
        />

    <Route
  path="/plants/:id"
  element={
    <ProtectedRoute role="user">
      <PlantDetails />
    </ProtectedRoute>
  }
/>

   <Route
          path="/plantcare"
          element={<PlantCare/>}
        />

        <Route
          path="/about"
          element={<About />}
        />

        {/* USER PROTECTED ROUTES */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute role="user">
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute role="user">
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute role="user">
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-orders"
          element={
            <ProtectedRoute role="admin">
              <AdminOrders />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;