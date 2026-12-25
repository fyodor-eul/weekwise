import { Link } from "react-router";
import { Card, ProgressBar } from "react-bootstrap";

const BudgetSummary = ({spent,limit,percent,variant}) => {
  // A new user has not limit yet
  if (limit === 0){
    return (
      <Card className="h-100">
        <Card.Body>
          <Card.Title>Weekly budget</Card.Title>
          <p>You have not set a weekly limit yet. Spent this week: ${spent.toFixed(2)}</p>
          <Link to="/budget">Set your weekly limit</Link>
        </Card.Body>
      </Card>
    );
  }

  const left = limit - spent;
  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title>Weekly budget</Card.Title>
        <h1>{left >= 0 ? `$${left.toFixed(2)} left` : `$${(-left).toFixed(2)} over` }</h1>
        <p>${spent.toFixed(2)} spent of ${limit.toFixed(2)}</p>
        <ProgressBar className="mb-3" now={percent} label={`${percent}%`} variant={variant} />
        <Link to="/budget">Change limit</Link>
      </Card.Body>
    </Card>
  );
};

export default BudgetSummary;











