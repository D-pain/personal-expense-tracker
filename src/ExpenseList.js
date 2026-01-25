function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty-text">No expenses found.</p>;
  }

  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Amount (₹)</th>
          <th>Category</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((exp) => (
          <tr key={exp.id}>
            <td>{exp.title}</td>
            <td>{exp.amount}</td>
            <td>{exp.category}</td>
            <td>
              <button
                className="delete-btn"
                onClick={() => onDelete(exp.id)}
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
