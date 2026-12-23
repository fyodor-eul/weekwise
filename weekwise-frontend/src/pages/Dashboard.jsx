const Dashboard = ({ user, expenses }) => {
  return (
    <>
      <h2>Hi, {user.name}</h2>
      <p>Expenses loaded: {expenses.length}</p>
    </>
  );
};

export default Dashboard;
