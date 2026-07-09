const express = require("express");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "CRUD API is running successfully",
  });
});

app.use("/users", userRoutes);

module.exports = app;
