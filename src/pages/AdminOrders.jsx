import { useEffect, useState } from "react";

import { getOrders } from "../services/api";

import AdminNavbar from "../components/AdminNavbar";

function AdminOrders() {

  const [orders, setOrders] =
    useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    const data =
      await getOrders();

    setOrders(data);

  };

  return (

    <>

      {/* 🌿 NAVBAR */}
      <AdminNavbar />

      <div className="container py-5">

        {/* 🌿 TITLE */}
        <div className="text-center mb-5">

          <h2 className="fw-bold">
            📊 All Orders
          </h2>

          <p className="text-muted">
            Manage customer orders
          </p>

        </div>

        {/* ❌ EMPTY */}
        {orders.length === 0 && (

          <div className="text-center">

            <h5>No orders found</h5>

          </div>

        )}

        {/* 🌿 ORDER LIST */}
        <div className="row g-4">

          {orders.map((order) => (

            <div
              key={order.id}
              className="col-12"
            >

              <div className="card shadow-sm border-0 p-4 h-100">

                {/* 👤 USER INFO */}
                <div className="row g-3 mb-3">

                  <div className="col-12 col-md-6">

                    <p className="mb-2">

                      <strong>
                        User ID:
                      </strong>{" "}

                      {order.userId}

                    </p>

                    <p className="mb-2">

                      <strong>
                        Payment:
                      </strong>{" "}

                      {order.payment}

                    </p>

                  </div>

                  <div className="col-12 col-md-6">

                    <p className="mb-2">

                      <strong>
                        Total:
                      </strong>{" "}

                      <span className="text-success fw-bold">
                        ₹{order.total}
                      </span>

                    </p>

                    <p className="mb-2">

                      <strong>
                        Address:
                      </strong>{" "}

                      {order.address}

                    </p>

                  </div>

                </div>

                <hr />

                {/* 🛒 ITEMS */}
                <h5 className="mb-4">
                  🛒 Ordered Items
                </h5>

                <div className="row g-3">

                  {order.items.map(
                    (item, i) => (

                      <div
                        key={i}
                        className="col-12 col-sm-6 col-lg-4"
                      >

                        <div className="border rounded p-3 h-100">

                          <h6 className="fw-bold">
                            {item.name}
                          </h6>

                          <p className="mb-1">
                            Quantity:
                            {" "}
                            {item.qty}
                          </p>

                          <p className="mb-0 text-success fw-bold">
                            ₹
                            {item.price *
                              item.qty}
                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </>

  );
}

export default AdminOrders;