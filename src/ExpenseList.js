function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty">No expenses found.</p>;
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (confirmDelete) {
      onDelete(id);
    }
  };

  const getCategoryClass = (cat) => {
    if (cat === "Food") return "tag food";
    if (cat === "Travel") return "tag travel";
    if (cat === "Shopping") return "tag shopping";
    return "tag other";
  };

  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Title</th>
          <th>Amount (₹)</th>
          <th>Category</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td>{e.date}</td>
            <td>{e.title}</td>
            <td>{e.amount}</td>
            <td>
              <span className={getCategoryClass(e.category)}>
                {e.category}
              </span>
            </td>
            <td>
              <button
                className="delete-btn"
                onClick={() => handleDelete(e.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseList;
