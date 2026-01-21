import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

function App() {
  const [expenseData, setExpenseData] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");

  function addNewExpense(expense) {
    setExpenseData((prevData) => [...prevData, expense]);
  }

  function removeExpense(expenseId) {
    const remainingExpenses = expenseData.filter(
      (item) => item.id !== expenseId
    );
    setExpenseData(remainingExpenses);
  }

  const displayedExpenses =
    categoryFilter === "All"
      ? expenseData
      : expenseData.filter(
          (item) => item.category === categoryFilter
        );

  const totalSpent = displayedExpenses.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{textAlign:"center"}}>Personal Expense Tracker</h2>

      <ExpenseForm onAddExpense={addNewExpense} />

      <div style={{ margin: "10px 0" }}>
        <label>Filter: </label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      <ExpenseList
        expenses={displayedExpenses}
        onDelete={removeExpense}
      />

      <h3>Total Spent: ₹{totalSpent}</h3>
    </div>
  );
}

export default App;
