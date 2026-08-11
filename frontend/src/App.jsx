
import BusinessDashboard from "./components/BusinessDashboard";
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  // =========================
  // GET EXPENSES
  // =========================

  const fetchExpenses = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      setExpenses(data);
    } catch (error) {
      console.error(error);
      alert("Could not connect to backend");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =========================
  // ADD EXPENSE
  // =========================

  const addExpense = async (e) => {
    e.preventDefault();

    if (!title || !amount || !date) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          amount: Number(amount),
          category,
          expense_date: date,
          description,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to add expense"
        );
      }

      alert("Expense added successfully!");

      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setDescription("");

      fetchExpenses();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // =========================
  // DELETE EXPENSE
  // =========================

  const deleteExpense = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete expense"
        );
      }

      fetchExpenses();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // =========================
  // SUMMARY
  // =========================

  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  const averageExpense =
    expenses.length > 0
      ? Math.round(
          totalExpenses / expenses.length
        )
      : 0;

  // =========================
  // UI
  // =========================

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">
        <div>
          <h1>💰 Expense Tracker</h1>
          <p>Track your expenses easily</p>
        </div>
      </header>

      {/* BUSINESS DASHBOARD */}

      <BusinessDashboard expenses={expenses} />

      {/* SUMMARY */}

      <div className="summary">

        <div className="card">
          <h3>Total Expenses</h3>
          <h2>₹{totalExpenses}</h2>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>

        <div className="card">
          <h3>Average Expense</h3>
          <h2>₹{averageExpense}</h2>
        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="content">

        {/* =========================
            ADD EXPENSE
        ========================= */}

        <section className="form-section">

          <h2>➕ Add Expense</h2>

          <form onSubmit={addExpense}>

            <label>
              Expense Title
            </label>

            <input
              type="text"
              placeholder="Enter expense title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <label>
              Amount
            </label>

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value)
              }
            />

            <label>
              Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Education</option>
              <option>Other</option>
            </select>

            <label>
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
            />

            <label>
              Description
            </label>

            <textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <button type="submit">
              + Add Expense
            </button>

          </form>

        </section>

        {/* =========================
            RECENT EXPENSES
        ========================= */}

        <section className="expenses-section">

          <h2>📋 Recent Expenses</h2>

          {expenses.length === 0 ? (

            <div className="empty-state">
              <p>No expenses added yet.</p>
            </div>

          ) : (

            expenses.map((expense) => (

              <div
                className="expense"
                key={expense.id}
              >

                <div className="expense-info">

                  <h3>
                    {expense.title}
                  </h3>

                  <p>
                    {expense.category} •{" "}
                    {expense.expense_date}
                  </p>

                  {expense.description && (
                    <small>
                      {expense.description}
                    </small>
                  )}

                </div>

                <div className="expense-actions">

                  <strong>
                    ₹{expense.amount}
                  </strong>

                  <button
                    className="delete"
                    onClick={() =>
                      deleteExpense(expense.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </section>

      </div>

    </div>
  );
}

export default App;