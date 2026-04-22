const express = require("express");
const router = express.Router();

const {
  createProfile,
  getAllTailors,
  checkProfile   
} = require("../controllers/tailorController");

router.post("/create", createProfile);
router.get("/all", getAllTailors);
router.get("/check/:id", checkProfile);

module.exports = router;