const express = require("express");
const app = express();
const morgan = require("morgan");
const mongoose = require("mongoose");

process.env.JWT_KEY = "this_is_secret_key";

// Routes
const productRoutes = require("./api/routes/products");
const orderRoutes = require("./api/routes/orders");
const userRoutes = require("./api/routes/user");

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/rest-api");


mongoose.connection.on("connected", () => {
  console.log("MongoDB connected successfully");
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB connection error:", err);
});

// Middleware
app.use(morgan("dev"));
app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// ✅ CORS FIRST
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.header("Access-Control-Allow-Methods", "PUT, POST, PATCH, DELETE, GET");
    return res.status(200).json({});
  }

  next();
});

// ✅ ROUTES
app.use("/user", userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

// DEBUG
app.use((req, res, next) => {
  console.log("👉", req.method, req.url);
  next();
});

// Home
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is working",
  });

});

// 404
app.use((req, res, next) => {
  const error = new Error("Not Found");
  error.status = 404;
  next(error);
});

// Error handler
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    error: {
      message: error.message,
    },
  });
});

module.exports = app;