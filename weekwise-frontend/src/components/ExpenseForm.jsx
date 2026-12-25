import { useState } from "react";
import { useNavigate } from "react-router";
import { Form, Button, Alert } from "react-bootstrap";
import getWeek from "../week";

const paymentMethods = ["PayLah!/PayNow", "Card", "EZ-Link", "Cash"];

const ExpenseForm = ({ user, categories, onAdd, expense, onUpdate }) => {
  const navigate = useNavigate();
  const { today, monday } = getWeek();

  // Date and payment method are already filled in
  const emptyForm = {
    amount: "",
    categoryId: "",
    paymentMethod: "PayLah!/PayNow",
    date: today,
    note: "",
  };

  // Editing: start with the chosen expense. Adding: start with the empty form
  const [form, setForm] = useState(expense || emptyForm);
  // The red box (error) and the green box (message)
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // to prevent double clicking Save
  const [message, setMessage] = useState("");

  // Update one field when the user types or selects
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({...prev, [name]: value}));
  };

  const handleSave = () => {
    setError("");
    setMessage("");

    // Turn the text into a number with 2 decimal places
    const amount = Number(Number(form.amount).toFixed(2));

    // Check the inputs before sending anything
    if(form.amount === ""){
      setError("Please enter an amount.");
      return;
    }
    if(amount <= 0){
      setError("Amount must be more than 0.");
      return;
    }
    if(amount > 10000){
      setError("Amount cannot be more than $10,000.");
      return;
    }
    if(form.categoryId === ""){
      setError("Please choose a category.");
      return;
    }
    if(form.date === ""){
      setError("Please choose a date");
      return;
    }
    if(form.date > today){
      setError("Date cannot be in the future.");
      return;
    }

    setSaving(true);
    // Editing: save the changes, then go back to the Expenses page
    if(expense) {
      const updatedExpense = { ...form, amount: amount, note: form.note.trim() };

      fetch(`http://localhost:5050/expenses/${expense.id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(updatedExpense),
      })
        .then((response) => response.json())
        .then((savedExpense) => {
          onUpdate(savedExpense);
          navigate("/expenses");
        })
        .catch((error) => {
          console.error("Error updating expenses:", error);
          setError("Could not save the changes.");
          setSaving(false);
        });
      return;
    }

    const newExpense = {
      userId: user.id,
      categoryId: form.categoryId,
      amount: amount,
      paymentMethod: form.paymentMethod,
      date: form.date,
      note: form.note.trim(),
      createdAt: new Date().toISOString(),
    };

    // Save to the backend
    fetch("http://localhost:5050/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newExpense),
    })
      .then((response) => response.json())
      .then((savedExpense) => {
        onAdd(savedExpense); // handleAddExpense: append to the list of expenses (only in app's memory to render the component with the updated list of expenses)
        setForm(emptyForm);  // reset the form
        setSaving(false);

        // An older expense is saved but the table shows only this week
        if(savedExpense.date < monday){
          setMessage("Expense added. It is from an earlier week, so it is not in this week's list.");
        }else{
          setMessage("Expense added.");
        }
      })
      .catch((error) => {
        console.error("Error adding expense:", error);
        setError("Error: Could not save the expense.")
        setSaving(false);
      });
  }

  return (
    <Form>
      <Form.Group className="mb-3" controlId="amount">
        <Form.Label>Amount ($) *</Form.Label>
        <Form.Control type="number" name="amount" placeholder="0.00" value={form.amount} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="categoryId">
        <Form.Label>Category *</Form.Label>
        <Form.Select name="categoryId" value={form.categoryId} onChange={handleChange}>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="paymentMethod">
        <Form.Label>Payment method</Form.Label>
        <Form.Select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
          {paymentMethods.map((method, index) => (
            <option key={index} value={method}>{method}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="date">
        <Form.Label>Date</Form.Label>
        <Form.Control type="date" name="date" value={form.date} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="note">
        <Form.Label>Note (optional)</Form.Label>
        <Form.Control type="text" name="note" maxLength={40} placeholder="e.g. Chicken rice" value={form.note} onChange={handleChange} />
      </Form.Group>

      { error && <Alert variant="danger">{error}</Alert> }
      { message && <Alert variant="success">{message}</Alert> }

      <Button variant="dark" className="w-100 mb-3" onClick={handleSave} disabled={saving}>
        {expense ? "Save changes" : "Save"}
      </Button>

      {expense && (
        <Button variant="outline-dark" className="w-100" onClick={() => navigate("/expenses")}>Cancel</Button>
      )}

    </Form>
  );
};

export default ExpenseForm;









