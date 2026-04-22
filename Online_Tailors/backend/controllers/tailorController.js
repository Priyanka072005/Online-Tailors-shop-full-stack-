const db = require("../config/db");

// ================= CREATE PROFILE =================
const createProfile = (req, res) => {
  const { user_id, shop_name, gender_type, services, location, open_time, close_time } = req.body;

  const sql = `
    INSERT INTO tailor_profiles 
    (user_id, shop_name, gender_type, services, location, open_time, close_time)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, shop_name, gender_type, services, location, open_time, close_time], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Profile created successfully" });
  });
};


//  GET ALL TAILORS 
const getAllTailors = (req, res) => {
  const sql = `
    SELECT tp.*, u.name, u.email 
    FROM tailor_profiles tp
    JOIN users u ON tp.user_id = u.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};


// CHECK PROFILE
const checkProfile = (req, res) => {
  const userId = req.params.id;

  const sql = "SELECT * FROM tailor_profiles WHERE user_id = ?";

  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length > 0) {
      res.json({ exists: true, profile: results[0] });
    } else {
      res.json({ exists: false });
    }
  });
};


// EXPORT 
module.exports = {
  createProfile,
  getAllTailors,
  checkProfile
};