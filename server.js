const express = require("express");
require("dotenv").config(); // Load environment variables
const cors = require("cors"); // <-- Add this line
const productRoutes = require("./routes/product.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // <-- Enable CORS for all origins
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Simple Products REST API." });
});
app.use("/api/products", productRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Something went wrong!",
    detail: process.env.NODE_ENV !== "production" ? err.message : null,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  console.log(`Access the API at http://localhost:${PORT}`);
});
