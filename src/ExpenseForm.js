import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [otherCategory, setOtherCategory] = useState("");

  function submitHandler(e) {
    e.preventDefault();

    const finalCategory =
      category === "Other" ? otherCategory : category;

    onAddExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
      category: finalCategory,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setOtherCategory("");
  }

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Other">Other</option>
      </select>

      {/* SHOW ONLY WHEN "Other" IS SELECTED */}
      {category === "Other" && (
        <input
          type="text"
          placeholder="Enter expense type"
          value={otherCategory}
          onChange={(e) => setOtherCategory(e.target.value)}
          required
        />
      )}

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
