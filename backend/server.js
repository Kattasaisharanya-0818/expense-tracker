const express = require("express");
const cors = require("cors");

const db = require("./db");
const expenseRoutes = require("./routes/expenses");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/expenses", expenseRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Expense Tracker Backend is running!",
  });
});

app.get("/api/test-db", (req, res) => {
  db.query("SELECT 1 AS test", (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database connection failed",
        error: err.message,
      });
    }

    res.json({
      message: "Database connected successfully!",
      result,
    });
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});