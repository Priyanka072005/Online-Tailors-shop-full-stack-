const db = require("../config/db");

//  CREATE ORDER
const createOrder = (req, res) => {
  const { customer_id, tailor_id, category, description } = req.body;

  const sql = `
    INSERT INTO orders (customer_id, tailor_id, category, description)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [customer_id, tailor_id, category, description], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Order created successfully" });
  });
};


//  GET TAILOR ORDERS 
const getTailorOrders = (req, res) => {
  const tailorId = req.params.id;

  const sql = `
    SELECT o.*, u.name AS customer_name
    FROM orders o
    JOIN users u ON o.customer_id = u.id
    WHERE o.tailor_id = ?
  `;

  db.query(sql, [tailorId], (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};


// UPDATE STATUS 
const updateOrderStatus = (req, res) => {
  const orderId = req.params.id;
  const { status } = req.body;

  const sql = "UPDATE orders SET status = ? WHERE id = ?";

  db.query(sql, [status, orderId], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Status updated" });
  });
};

const getCustomerOrders = (req, res) => {
  const customerId = req.params.id;

  const sql = `
    SELECT o.*, u.name AS tailor_name
    FROM orders o
    JOIN users u ON o.tailor_id = u.id
    WHERE o.customer_id = ?
  `;

  db.query(sql, [customerId], (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};

// EXPORT
module.exports = {
  createOrder,
  getTailorOrders,
  updateOrderStatus,
  getCustomerOrders
};