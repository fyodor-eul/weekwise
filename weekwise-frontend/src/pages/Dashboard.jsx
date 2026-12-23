const Dashboard = ({expenses }) => {
  return (
    <>
      <h2>Dashboard</h2>
      <p>Expenses loaded: {expenses.length}</p>
    </>
  );
};

export default Dashboard;
