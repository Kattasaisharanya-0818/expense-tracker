const express = require("express");
const router = express.Router();

const db = require("../db");

// Get all expenses
router.get("/", (req, res) => {
  const sql = "SELECT * FROM expenses ORDER BY expense_date DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch expenses",
        error: err.message,
      });
    }

    res.json(results);
  });
});

// Add expense
router.post("/", (req, res) => {
  const {
    title,
    amount,
    category,
    expense_date,
    description,
  } = req.body;

  if (!title || !amount || !category || !expense_date) {
    return res.status(400).json({
      message: "Please fill all required fields",
    });
  }

  const sql = `
    INSERT INTO expenses
    (user_id, title, amount, category, expense_date, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    1,
    title,
    amount,
    category,
    expense_date,
    description || "",
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to add expense",
        error: err.message,
      });
    }

    res.status(201).json({
      message: "Expense added successfully",
      expenseId: result.insertId,
    });
  });
});

// Delete expense
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM expenses WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to delete expense",
          error: err.message,
        });
      }

      res.json({
        message: "Expense deleted successfully",
      });
    }
  );
});

module.exports = router;