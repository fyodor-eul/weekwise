const Budget = ({budgets, categories}) => {
  return (
    <>
      <h2>Budget & Categories</h2>
      <p>Budgets loaded: {budgets.length}</p>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>{category.name}</li>
        ))}
      </ul>
    </>
  );
};

export default Budget;
