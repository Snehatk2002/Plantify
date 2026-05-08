import { useContext, useState } from "react";

import { CartContext } from "../context/CartContext";

import { addOrder } from "../services/api";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

function Checkout() {

  const {
    cart,
    total,
    clearCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const location = useLocation();

  // BUY NOW ITEM
  const buyNowItem =
    location.state?.buyNowItem;

  // SHOW ITEMS
  const orderItems = buyNowItem
    ? [buyNowItem]
    : cart;

  // TOTAL
  const finalTotal = buyNowItem
    ? buyNowItem.price *
      buyNowItem.qty
    : total;

  const [form, setForm] =
    useState({
      name: "",
      address: "",
      phone: "",
      payment: "COD",
    });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };

  // PLACE ORDER
  const handleOrder = async () => {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      !form.name ||
      !form.address ||
      !form.phone
    ) {

      alert("Fill all fields");

      return;
    }

    if (orderItems.length === 0) {

      alert("Cart is empty");

      return;
    }

    const order = {

      userId:
        user?.id || "guest",

      items: orderItems,

      total: finalTotal,

      address: form.address,

      phone: form.phone,

      payment: form.payment,

      status: "Placed",

      createdAt:
        new Date().toLocaleString(),

    };

    try {

      await addOrder(order);

      // CLEAR ONLY CART ORDERS
      if (!buyNowItem) {

        clearCart();

      }

      alert(
        "🎉 Order placed successfully!"
      );

      navigate("/orders");

    } catch (error) {

      console.error(error);

      alert(
        "Failed to place order"
      );

    }
  };

  // QR
  const qrImage =
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=plantify@upi&pn=Plantify&am=${finalTotal}&cu=INR`;

  return (

    <div className="container py-5">

      <h2 className="text-center mb-5 fw-bold">
        💳 Checkout
      </h2>

      <div className="row g-4">

        {/* ORDER SUMMARY */}
        <div className="col-12 col-lg-6">

          <div className="card p-4 shadow-sm h-100">

            <h4 className="mb-4">
              🛒 Order Summary
            </h4>

            {orderItems.length === 0 ? (

              <p>No items in cart</p>

            ) : (

              orderItems.map((item) => (

                <div
                  key={item.id}
                  className="d-flex justify-content-between align-items-center mb-3 flex-wrap"
                >

                  <span className="fw-semibold">
                    {item.name} x {item.qty}
                  </span>

                  <span className="text-success fw-bold">
                    ₹
                    {item.price *
                      item.qty}
                  </span>

                </div>

              ))

            )}

            <hr />

            <h5 className="fw-bold">
              Total: ₹{finalTotal}
            </h5>

          </div>

        </div>

        {/* FORM */}
        <div className="col-12 col-lg-6">

          <div className="card p-4 shadow-sm h-100">

            <h4 className="mb-4">
              📦 Delivery Details
            </h4>

            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="form-control mb-3"
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Enter Address"
              className="form-control mb-3"
              rows="3"
              onChange={handleChange}
            ></textarea>

            <input
              type="text"
              name="phone"
              placeholder="Enter Phone"
              className="form-control mb-3"
              onChange={handleChange}
            />

            {/* PAYMENT */}
            <select
              name="payment"
              className="form-select mb-3"
              onChange={handleChange}
            >

              <option value="COD">
                Cash on Delivery
              </option>

              <option value="UPI">
                UPI (QR Payment)
              </option>

            </select>

            {/* QR */}
            {form.payment ===
              "UPI" && (

              <div className="text-center mb-4">

                <p className="fw-semibold">
                  Scan & Pay
                </p>

                <img
                  src={qrImage}
                  alt="QR Code"
                  className="img-fluid rounded shadow"
                  style={{
                    maxWidth: "220px"
                  }}
                />

              </div>

            )}

            <button
              className="btn btn-success w-100 py-2 fw-bold"
              onClick={handleOrder}
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Checkout;