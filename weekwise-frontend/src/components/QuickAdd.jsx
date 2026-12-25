import { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import getWeek from "../week";

const QuickAdd = ({user, categories, onAdd}) => {
  const { today } = getWeek();

  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // to prevent double clicking Save
  const [message, setMessage] = useState("");

  const handleAdd = () =>{
    setError("");
    setMessage("");

    // Turn the text into a number with 2 decimal places
    const cleanAmount = Number(Number(amount).toFixed(2));

    if (amount === "") {
      setError("Please enter an amount.");
      return;
    }

    if (cleanAmount <= 0) {
      setError("Amount must be more than 0.");
      return;
    }

    if (cleanAmount > 10000) {
      setError("Amount cannot be more than $10,000.");
      return;
    }

    if (categoryId === ""){
      setError("Please choose a category.");
      return;
    }

    // Date, payment method and note use dafaults values
    const newExpense = {
      userId: user.id,
      categoryId: categoryId,
      amount: cleanAmount,
      paymentMethod: "PayLah!/PayNow",
      date: today,
      note: "",
      createdAt: new Date().toISOString(),
    };

    setSaving(true);
    fetch("http://localhost:5050/expenses", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newExpense),
    })
      .then((response) => response.json())
      .then((savedExpense) => {
        onAdd(savedExpense);
        setAmount("");
        setCategoryId("");
        setMessage("Expense added.");
        setSaving(false);
      })
      .catch((error) => {
        console.error("Error adding expense:", error);
        setError("Could not save the expense.");
        setSaving(false);
      });
  };

  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title>Quick add</Card.Title>

        <Form.Group className="mb-3" controlId="quickAmount">
          <Form.Label>Amount ($)</Form.Label>
          <Form.Control type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="quickCategory">
          <Form.Label>Category</Form.Label>
          <Form.Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <p>Date: today. Payment: PayLah!/PayNow.</p>

        {error && <Alert variant="danger">{error}</Alert>}
        {message && <Alert variant="success">{message}</Alert>}

        <Button variant="dark" className="w-100" onClick={handleAdd} disabled={saving}>Add expense</Button>
      </Card.Body>
    </Card>
  );
};

export default QuickAdd;





