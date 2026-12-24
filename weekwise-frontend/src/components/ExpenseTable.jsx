import { Table } from "react-bootstrap";

const ExpenseTable = ({ expenses, categories }) => {
  // An expense only has a categoryId, so look up the category's name
  const getCategoryName = (categoryId) => {
    const matches = categories.filter((category) => category.id === categoryId);
    return matches.length > 0 ? matches[0].name : "";
  };

  return (
    <Table responsive>
      <thead>
        <tr>
          <th>Date</th>
          <th>Note</th>
          <th>Category</th>
          <th>Payment</th>
          <th>Amount</th>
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
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ExpenseTable;
