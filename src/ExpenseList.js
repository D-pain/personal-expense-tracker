function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p>No expenses found.</p>;
  }

  return (
    <table
      border="1"
      cellPadding="8"
      cellSpacing="0"
      style={{ marginTop: "15px", width: "100%" }}
    >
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
              <button onClick={() => onDelete(exp.id)}>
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
