import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { Link } from "react-router-dom";

function Cart() {

  const {
    cart,
    removeFromCart,
    updateQty,
    total
  } = useContext(
    CartContext
  );

  return (

    <div className="container py-5">

      {/* 🌿 TITLE */}
      <div className="text-center mb-5">

        <h2 className="fw-bold">
          🛒 My Cart
        </h2>

      </div>

      {/* 🌿 EMPTY CART */}
      {cart.length === 0 ? (

        <div className="text-center py-5">

          <h5 className="mb-4">
            No items in cart
          </h5>

          <Link
            to="/plants"
            className="btn btn-success px-4 py-2"
          >
            🌿 Shop Plants
          </Link>

        </div>

      ) : (

        <>

          {/* 🌿 CART ITEMS */}
          <div className="row g-4">

            {cart.map((item) => (

              <div
                key={item.id}
                className="col-12"
              >

                <div className="card shadow-sm border-0 p-3">

                  <div className="row align-items-center g-3">

                    {/* 🌿 IMAGE */}
                    <div className="col-12 col-sm-3 col-md-2 text-center">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover"
                        }}
                      />

                    </div>

                    {/* 🌿 DETAILS */}
                    <div className="col-12 col-sm-5 col-md-4">

                      <h5 className="fw-bold mb-2">

                        {item.name}

                      </h5>

                      <p className="text-muted mb-1">

                        Price: ₹{item.price}

                      </p>

                      <p className="fw-bold text-success mb-0">

                        Subtotal:
                        {" "}
                        ₹
                        {item.price *
                          item.qty}

                      </p>

                    </div>

                    {/* 🔄 QTY */}
                    <div className="col-12 col-sm-4 col-md-3">

                      <div className="d-flex justify-content-center align-items-center gap-2">

                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQty(
                              item.id,
                              item.qty - 1
                            )
                          }
                          disabled={
                            item.qty <= 1
                          }
                        >
                          −
                        </button>

                        <span className="fw-bold px-2">

                          {item.qty}

                        </span>

                        <button
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            updateQty(
                              item.id,
                              item.qty + 1
                            )
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* ❌ REMOVE */}
                    <div className="col-12 col-md-3 text-center">

                      <button
                        className="btn btn-danger w-100"
                        onClick={() =>
                          removeFromCart(
                            item.id
                          )
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* 💰 TOTAL */}
          <div className="card shadow-sm border-0 p-4 mt-5">

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">

              <h4 className="fw-bold mb-0">

                Total:
                {" "}
                <span className="text-success">
                  ₹{total}
                </span>

              </h4>

              <Link
                to="/checkout"
                className={`btn px-4 py-2 ${
                  cart.length === 0
                    ? "btn-secondary disabled"
                    : "btn-primary"
                }`}
              >
                Proceed to Checkout
              </Link>

            </div>

          </div>

        </>

      )}

    </div>

  );
}

export default Cart;