const Expenses = ({expenses}) => {
  return (
    <>
      <h2>Expenses</h2>
      <ul>
        {expenses.map((expense)=>(
          <li key={expense.id}>
            {expense.date}: {expense.note} (${expense.amount})
          </li>
        ))}
      </ul>
    </>
  );
};

export default Expenses;
