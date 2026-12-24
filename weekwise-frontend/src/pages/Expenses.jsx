import { useSearchParams, useParams, useNavigate, Link } from "react-router";
import { Row, Col, Card, Form, Alert } from "react-bootstrap";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import getWeek from "../week";

const Expenses = ({user, expenses, categories, onAdd, onUpdate, onDelete}) => {
  const { monday, sunday } = getWeek();
  const navigate = useNavigate();

  // On /expenses/3/edit, id is "3". On /expenses, id is undefined
  const { id } = useParams();
  const matches = expenses.filter((expense) => expense.id === id);
  const editingExpense = matches[0];

  // Remove the expense. If it was open in the form, go back to adding
  const handleDelete = (deleteId) => {
    onDelete(deleteId);
    if(deleteId === id){     // if it was open in the form.
      navigate("/expenses"); // goes to /expenses
    }
  };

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
            <Card.Title>{id ? "Edit expense" : "Add expense"}</Card.Title>
            {id && !editingExpense ? (
              <Alert variant="warning">
                This expense does not exist. <Link to="/expenses">Add a new one</Link>
              </Alert>
            ) : (
              <ExpenseForm
                  key={id || "new"}
                  user={user}
                  categories={categories}
                  onAdd={onAdd}
                  expense={editingExpense}
                  onUpdate={onUpdate}
              />
            )}
          </Card.Body>
        </Card>
      </Col>

      {/* Right side: Table */}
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
              <ExpenseTable expenses={displayedExpenses} categories={categories} onDelete={handleDelete} />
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
