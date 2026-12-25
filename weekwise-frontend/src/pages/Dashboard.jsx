import { Link } from "react-router";
import { Row, Col, Card, Table, Alert } from "react-bootstrap";
import BudgetSummary from "../components/BudgetSummary";
import QuickAdd from "../components/QuickAdd";
import getWeek from "../week";

// Add up the amounts in a list of expenses
const getTotal = (list) => {
  let total = 0;
  for(const expense of list){
    total = total + expense.amount;
  }
  return Number(total.toFixed(2));
};

const Dashboard = ({ user, expenses, categories, budget, onAdd }) => {
  const {monday,sunday,daysLeft} = getWeek();

  // The totals are worked out here every time. They are never saved
  const spent = getTotal(expenses);
  const limit = budget ? budget.weeklyLimit : 0;
  const warningAmount = Number((limit * 0.8).toFixed(2));
  const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;

  // Choose the alert. No limit means no alert
  let variant = "dark";
  let alertText = "";
  if (limit > 0 && spent >= limit){
    variant = "danger";
    alertText = "You have reached your weekly limit. Try not to spend more this week.";
  }else if (limit > 0 && spent >= warningAmount){
    variant = "warning";
    alertText = `You have used ${percent}% of your weekly limit. Days left this week: ${daysLeft}.`;
  }

  // Total for each category: remove the empty ones, biggest first
  const categoryTotals = categories.map((category) => ({
    id: category.id,
    name: category.name,
    total: getTotal(expenses.filter((expense) => expense.categoryId === category.id)),
  }))
    .filter((category) => category.total > 0)
    .sort((a,b) => b.total - a.total); // biggest first

  // The list is already newest first, so take the first 4.
  const recentExpenses = expenses.slice(0, 4);

  // An expense only has a categoryId, so look up the category's name
  const getCategoryName = (categoryId) => {
    const matches = categories.filter((category) => category.id === categoryId);
    return matches.length > 0 ? matches[0].name : "";
  };

  return (
    <>
      <h2>Hi, {user.name}</h2>
      <p>This week: {monday} to {sunday}</p>

      {alertText && <Alert variant={variant}>{alertText}</Alert>}
      <Row>
        <Col lg={7} className="mb-3">
          <BudgetSummary spent={spent} limit={limit} percent={percent} variant={variant} />
        </Col>
        <Col lg={5} className="mb-3">
          <QuickAdd user={user} categories={categories} onAdd={onAdd} />
        </Col>
      </Row>

      <Row>
        <Col lg={5} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Spending by category</Card.Title>
              {categoryTotals.length > 0 ? (
                <>
                  <Table responsive>
                    <tbody>
                      {categoryTotals.map((category) => (
                        <tr key={category.id}>
                          <td>{category.name}</td>
                          <td>${category.total.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                  <p>Top category: {categoryTotals[0].name}</p>
                </>
              ) : (
                <p>No expenses yet this week.</p>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Recent expenses</Card.Title>
              {recentExpenses.length > 0 ? (
                <Table responsive>
                  <tbody>
                    {recentExpenses.map((expense) => (
                      <tr key={expense.id}>
                        <td>{expense.note || "-"}</td>
                        <td>{getCategoryName(expense.categoryId)}</td>
                        <td>${expense.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p>No expenses yet this week.</p>
              )}
              <Link to="/expenses">View all</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Dashboard;
