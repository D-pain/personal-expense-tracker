import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [theme, setTheme] = useState("light");

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  const total = filteredExpenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  return (
    <div className={`page ${theme}`}>
      <div className={`app-container ${theme}`}>
        {/* Theme toggle */}
        <button
          className="theme-btn"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <h2 className="title">Personal Expense Tracker</h2>

        <ExpenseForm onAddExpense={addExpense} />

        <div className="filter-box">
          <label>Filter:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
          </select>
        </div>

        <ExpenseList
          expenses={filteredExpenses}
          onDelete={deleteExpense}
        />

        <h3 className="total">Total Spent: ₹{total}</h3>
      </div>
    </div>
  );
}

export default App;
