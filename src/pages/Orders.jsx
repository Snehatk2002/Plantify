import { useEffect, useState } from "react";

import { getUserOrders } from "../services/api";

function Orders() {

  const [orders, setOrders] =
    useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const data =
      await getUserOrders(
        user?.id
      );

    setOrders(data);

  };

  return (

    <div className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        📦 My Orders
      </h2>

      {orders.length === 0 && (

        <div className="text-center">

          <h5>No orders yet</h5>

        </div>

      )}

      <div className="row g-4">

        {orders.map((order) => (

          <div
            key={order.id}
            className="col-12"
          >

            <div className="card shadow-sm border-0 p-4 h-100">

              {/* ORDER DETAILS */}
              <div className="row g-3">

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
                      Payment:
                    </strong>{" "}

                    {order.payment}

                  </p>

                  <p className="mb-2">

                    <strong>
                      Status:
                    </strong>{" "}

                    <span className="badge bg-success">
                      {order.status}
                    </span>

                  </p>

                </div>

                <div className="col-12 col-md-6">

                  <p className="mb-2">

                    <strong>
                      Address:
                    </strong>

                  </p>

                  <p className="text-muted">
                    {order.address}
                  </p>

                </div>

              </div>

              <hr />

              {/* ITEMS */}
              <h5 className="mb-3">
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

  );
}

export default Orders;