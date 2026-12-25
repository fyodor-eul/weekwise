import { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";

const BudgetForm = ({user, budget, onSaveBudget}) => {
  // Start with the saved limit. A new user starts with an empty box
  const [limit, setLimit] = useState(budget ? budget.weeklyLimit : "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // to prevent double clicking Save
  const [message, setMessage] = useState("");

  const handleSave = () => {
    setError("");
    setMessage("");

    // Turn the text into a number with 2 decimal places
    const cleanLimit = Number(Number(limit).toFixed(2));

    if(limit === ""){
      setError("Please enter a weekly limit.");
      return;
    }

    if(cleanLimit <= 0){
      setError("Limit must be more than 0.");
      return;
    }

    if(cleanLimit > 10000){
      setError("Limit cannot be more than $10,000.");
      return;
    }

    // No budget yet: add one (POST).
    // Already have one: replace it (PUT)
    let url = "http://localhost:5050/budgets";
    let method = "POST";
    if(budget){
      url = `http://localhost:5050/budgets/${budget.id}`;
      method = "PUT";
    }

    const newBudget = {
      userId: user.id,
      weeklyLimit: cleanLimit,
      updatedAt: new Date().toISOString(),
    };

    setSaving(true);
    fetch(url, {
      method: method,
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newBudget),
    })
      .then((response) => response.json())
      .then((savedBudget) => {
        onSaveBudget(savedBudget);
        setLimit(savedBudget.weeklyLimit);
        setMessage("Weekly limit saved.");
        setSaving(false);
      })
      .catch((error) => {
        console.error("Error saving limit:", error);
        setError("Could not save the limit.");
        setSaving(false);
      });
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>Weekly budget</Card.Title>

        <Form.Group className="mb-3" controlId="weeklyLimit">
          <Form.Label>Weekly limit ($)</Form.Label>
          <Form.Control type="number" placeholder="e.g. 80" value={limit} onChange={(e) => setLimit(e.target.value)} />
        </Form.Group>

        <p>The week runs from Monday to Sunday and resets every Monday.</p>

        {budget && (
          <>
            <p>Last updated: {new Date(budget.updatedAt).toDateString()}</p>
            <p>
              Warning at 80%: ${(budget.weeklyLimit * 0.8).toFixed(2)}
              <br />
              Limit reached at 100%: ${budget.weeklyLimit.toFixed(2)}
            </p>
          </>
        )}

        {error && <Alert variant="danger">{error}</Alert>}
        {message && <Alert variant="success">{message}</Alert>}

        <Button variant="dark" className="w-100" onClick={handleSave} disabled={saving}>Save limit</Button>
      </Card.Body>
    </Card>
  );
};

export default BudgetForm;
