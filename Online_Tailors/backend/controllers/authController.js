const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const register = (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 8);

  const userSql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

  db.query(userSql, [name, email, hashedPassword, role], (err, result) => {
    if (err) return res.status(500).json(err);

    const userId = result.insertId;

    if (role === "customer") {
      db.query("INSERT INTO customers (user_id) VALUES (?)", [userId]);
    } else if (role === "tailor") {
      db.query("INSERT INTO tailor_profiles (user_id) VALUES (?)", [userId]);
    }

    res.json({ message: "Registered successfully" });
  });
};

// LOGIN
const login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    const user = results[0];

    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, "secretkey");

    res.json({ token, user });
  });
};

module.exports = {
  register,
  login
};