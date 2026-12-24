import { useSearchParams } from "react-router";
import { Row, Col, Card, Form } from "react-bootstrap";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import getWeek from "../week";

const Expenses = ({user, expenses, categories, onAdd}) => {
  const { monday, sunday } = getWeek();

  // The chosen category is kept in URL, e.g. /expenses?category=1
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("category");

  // Show only the chosen category, or everything if no category is chosen
  let displayedExpenses;
  if(filter){
    displayedExpenses = expenses.filter((expense) => expense.categoryId === filter);
  }else{
    displayedExpenses = expenses;
  }

  // Update the URL when the user picks a category
  const handleFilterChange = (e) => {
    if(e.target.value === ""){
      setSearchParams({});
    }else{
      setSearchParams({category: e.target.value});
    }
  };

  return (
    <Row>
      {/* Left side: the form */}
      <Col lg={4} className="mb-3">
        <Card>
          <Card.Body>
            <Card.Title>Add expense</Card.Title>
            <ExpenseForm user={user} categories={categories} onAdd={onAdd} />
          </Card.Body>
        </Card>
      </Col>

      <Col lg={8}>
        <Card>
          <Card.Body>
            <Card.Title>This week's expenses</Card.Title>
            <p>{monday} to {sunday}</p>

            <Form.Group className="mb-3" controlId="filter">
              <Form.Label>Filter by category</Form.Label>
              <Form.Select value={filter || ""} onChange={handleFilterChange}>
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </Form.Select>
            </Form.Group>

            {displayedExpenses.length > 0 ? (
              <ExpenseTable expenses={displayedExpenses} categories={categories} />
            ) : (
              <p>{filter ? "No expenses in this category this week." : "No expenses yet this week."}</p>
            )}

          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Expenses;
