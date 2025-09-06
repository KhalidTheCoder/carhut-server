const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { connectDB } = require("./config/db");
const carRoutes  = require("./routes/cars");
const blogRoutes  = require("./routes/blogs");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/cars", carRoutes);
app.use("/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.send("Server is Running");
});

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to DB", err);
  });
