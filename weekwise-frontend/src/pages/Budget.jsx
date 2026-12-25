import { Row, Col } from "react-bootstrap";
import BudgetForm from "../components/BudgetForm";
import CategoryManager from "../components/CategoryManager";

const Budget = ({
  user,
  budget,
  categories,
  expenses,
  onSaveBudget,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}) => {
  return (
    <>
      <Row>
        <Col lg={5} className="mb-3">
          <BudgetForm user={user} budget={budget} onSaveBudget={onSaveBudget} />
        </Col>
        <Col lg={7} className="mb-3">
          <CategoryManager
            user={user}
            categories={categories}
            expenses={expenses}
            onAdd={onAddCategory}
            onUpdate={onUpdateCategory}
            onDelete={onDeleteCategory}
          />
        </Col>
      </Row>
    </>
  );
};

export default Budget;
