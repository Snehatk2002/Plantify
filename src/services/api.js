const BASE_URL = "http://localhost:3000";

/* =========================
   🔐 AUTH APIs
========================= */

// LOGIN
export const loginUser = async (email, password) => {
  const res = await fetch(
    `${BASE_URL}/users?email=${email}&password=${password}`
  );
  return res.json();
};

// REGISTER
export const registerUser = async (userData) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });
  return res.json();
};

// CHECK USER
export const checkUserExists = async (email) => {
  const res = await fetch(`${BASE_URL}/users?email=${email}`);
  return res.json();
};



/* 🌿 ADD PLANT */
export const addPlant = async (plant) => {
  const res = await fetch(`${BASE_URL}/plants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant)
  });
  return res.json();
};

/* ✏️ UPDATE PLANT */
export const updatePlant = async (id, plant) => {
  const res = await fetch(`${BASE_URL}/plants/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant)
  });
  return res.json();
};

/* ❌ DELETE PLANT */
export const deletePlant = async (id) => {
  await fetch(`${BASE_URL}/plants/${id}`, {
    method: "DELETE"
  });
};





/* =========================
   🌿 PLANT APIs
========================= */

// GET ALL PLANTS
export const getPlants = async () => {
  const res = await fetch(`${BASE_URL}/plants`);
  return res.json();
};

// GET SINGLE PLANT
export const getPlantById = async (id) => {
  const res = await fetch(`${BASE_URL}/plants/${id}`);
  return res.json();
};

/* 🛒 GET CART */
export const getCart = async () => {
  const res = await fetch(`${BASE_URL}/cart`);
  return res.json();
};

/* ➕ ADD TO CART */
export const addToCartApi = async (item) => {
  const res = await fetch(`${BASE_URL}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  });
  return res.json();
};

/* ❌ REMOVE */
export const removeFromCartApi = async (id) => {
  await fetch(`${BASE_URL}/cart/${id}`, {
    method: "DELETE"
  });
};



/* 🧾 ADD ORDER */
export const addOrder = async (order) => {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(order)
  });
  return res.json();
};

/* 📦 GET ALL ORDERS (ADMIN) */
export const getOrders = async () => {
  const res = await fetch(`${BASE_URL}/orders`);
  return res.json();
};

/* 👤 GET USER ORDERS */
export const getUserOrders = async (userId) => {
  const res = await fetch(`${BASE_URL}/orders?userId=${userId}`);
  return res.json();
};