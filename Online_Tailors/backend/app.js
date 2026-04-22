const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();



app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const tailorRoutes = require("./routes/tailorRoutes");
app.use("/api/tailor", tailorRoutes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("TailorConnect API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});