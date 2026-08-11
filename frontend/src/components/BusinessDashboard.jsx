import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { useState } from "react";

function BusinessDashboard({ expenses = [] }) {
  // =========================
  // CHART COLORS
  // =========================

  const [barColor, setBarColor] = useState("#2563eb");

  const [pieColors, setPieColors] = useState([
    "#2563eb",
    "#7c3aed",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
    "#84cc16",
  ]);

  // Change bar chart color
  const handleBarColorChange = (event) => {
    setBarColor(event.target.value);
  };

  // Change pie chart color
  const handlePieColorChange = (index, color) => {
    setPieColors((oldColors) => {
      const newColors = [...oldColors];
      newColors[index] = color;
      return newColors;
    });
  };

  // =========================
  // SUMMARY CALCULATIONS
  // =========================

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const totalTransactions = expenses.length;

  const averageExpense =
    totalTransactions > 0
      ? Math.round(totalExpenses / totalTransactions)
      : 0;

  const highestExpense =
    expenses.length > 0
      ? Math.max(
          ...expenses.map((expense) =>
            Number(expense.amount || 0)
          )
        )
      : 0;

  // =========================
  // CATEGORY DATA
  // =========================

  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category = expense.category || "Other";

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(expense.amount || 0);
  });

  const categoryData = Object.entries(categoryTotals).map(
    ([category, amount]) => ({
      category,
      amount,
    })
  );

  // =========================
  // MONTHLY DATA
  // =========================

  const monthlyTotals = {};

  expenses.forEach((expense) => {
    const date = new Date(expense.expense_date);

    if (!isNaN(date.getTime())) {
      const month = date.toLocaleString("en-US", {
        month: "short",
      });

      monthlyTotals[month] =
        (monthlyTotals[month] || 0) +
        Number(expense.amount || 0);
    }
  });

  const monthlyData = Object.entries(monthlyTotals).map(
    ([month, amount]) => ({
      month,
      amount,
    })
  );

  return (
    <div className="dashboard">

      {/* =========================
          TITLE
      ========================= */}

      <h1>💼 Business Expense Dashboard</h1>

      <p className="dashboard-subtitle">
        Monitor and analyze your business spending
      </p>

      {/* =========================
          SUMMARY CARDS
      ========================= */}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>💰 Total Expenses</h3>
          <h2>₹{totalExpenses}</h2>
        </div>

        <div className="dashboard-card">
          <h3>🧾 Transactions</h3>
          <h2>{totalTransactions}</h2>
        </div>

        <div className="dashboard-card">
          <h3>📊 Average Expense</h3>
          <h2>₹{averageExpense}</h2>
        </div>

        <div className="dashboard-card">
          <h3>🔥 Highest Expense</h3>
          <h2>₹{highestExpense}</h2>
        </div>

      </div>

      {/* =========================
          COLOR SETTINGS
      ========================= */}

      <div className="color-settings">

        <h2>🎨 Chart Color Settings</h2>

        {/* BAR CHART COLOR */}

        <div className="color-setting">

          <label>
            📊 Bar Chart Color
          </label>

          <input
            type="color"
            value={barColor}
            onChange={handleBarColorChange}
          />

          <span>{barColor}</span>

        </div>

        {/* PIE CHART COLORS */}

        <h3 className="color-subtitle">
          🥧 Pie Chart Colors
        </h3>

        {categoryData.length === 0 ? (
          <p className="no-colors">
            Add an expense to customize pie-chart colors.
          </p>
        ) : (
          categoryData.map((item, index) => (
            <div
              className="color-setting"
              key={item.category}
            >

              <label>
                {item.category}
              </label>

              <input
                type="color"
                value={
                  pieColors[index % pieColors.length]
                }
                onChange={(event) =>
                  handlePieColorChange(
                    index % pieColors.length,
                    event.target.value
                  )
                }
              />

              <span>
                {pieColors[index % pieColors.length]}
              </span>

            </div>
          ))
        )}

      </div>

      {/* =========================
          CHARTS
      ========================= */}

      <div className="charts">

        {/* =========================
            BAR CHART
        ========================= */}

        <div className="chart-card">

          <h2>📊 Monthly Expenses</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart data={monthlyData}>

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="amount"
                name="Expenses"
                fill={barColor}
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* =========================
            PIE CHART
        ========================= */}

        <div className="chart-card">

          <h2>🥧 Expenses by Category</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={categoryData}
                dataKey="amount"
                nameKey="category"
                outerRadius={100}
                label
              >

                {categoryData.map(
                  (entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        pieColors[
                          index % pieColors.length
                        ]
                      }
                    />
                  )
                )}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default BusinessDashboard;