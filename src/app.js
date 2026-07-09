const express = require("express");

const prisma = require("./lib/prisma");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    // Check database connectivity
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "UP",
      application: "Running - CRUD Auto Deploy Test",
      database: "Connected",
    });
  } catch (error) {
    res.status(500).json({
      status: "DOWN",
      application: "Running",
      database: "Disconnected",
      error: error.message,
    });
  }
});

app.use("/users", userRoutes);

module.exports = app;
