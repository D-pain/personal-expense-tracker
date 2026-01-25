import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Food");
  const [otherCategory, setOtherCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const finalCategory =
      category === "Other" ? otherCategory : category;

    onAddExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
      date,
      category: finalCategory,
    });

    setTitle("");
    setAmount("");
    setDate("");
    setCategory("Food");
    setOtherCategory("");
  };

  return (
    <form className="expense-form" onSubmit={submitHandler}>
      <input
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      {category === "Other" && (
        <input
          placeholder="Other category"
          value={otherCategory}
          onChange={(e) => setOtherCategory(e.target.value)}
          required
        />
      )}

      <button className="add-expense-btn">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;
