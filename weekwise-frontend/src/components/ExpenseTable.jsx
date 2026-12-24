import { useState } from "react";
import { Link } from "react-router";
import { Table, Button, Alert } from "react-bootstrap";

const ExpenseTable = ({expenses, categories, onDelete}) => {
  // The id of the expense that is asking "Delete?". null means none
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState("");

  // An expense only has a categoryId so look up the category's name
  const getCategoryName = (categoryId) => {
    const matches = categories.filter((category) => category.id === categoryId);
    return matches.length > 0 ? matches[0].name : "";
  }

  const handleDelete = (id) => {
    setError("");

    fetch(`http://localhost:5050/expenses/${id}`, { method: "DELETE" })
      .then((response) => response.json())
      .then(() => {
        setConfirmId(null);
        onDelete(id);
      })
      .catch((error) => {
        console.error("Error deleting expense:", error);
        setError("Could not delete the expense.");
      });
  };

  return (
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      <Table responsive>
        <thead>
          <tr>
            <th>Date</th>
            <th>Note</th>
            <th>Category</th>
            <th>Payment</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.date}</td>
              <td>{expense.note}</td>
              <td>{getCategoryName(expense.categoryId)}</td>
              <td>{expense.paymentMethod}</td>
              <td>${expense.amount.toFixed(2)}</td>
              {/*Buttons*/}
              <td>
                {confirmId === expense.id ? (
                  <>
                    Delete?{" "}
                    <Button size="sm" variant="danger" onClick={() => handleDelete(expense.id)}>Yes</Button>{" "}
                    <Button size="sm" variant="outline-dark" onClick={() => setConfirmId(null)}>No</Button>
                  </>
                ) : (
                  <>
                      <Button as={Link} to={`/expenses/${expense.id}/edit`} size="sm" variant="outline-dark">Edit</Button>{" "}
                      <Button size="sm" variant="outline-danger" onClick={() => setConfirmId(expense.id)}>Delete</Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

export default ExpenseTable;
