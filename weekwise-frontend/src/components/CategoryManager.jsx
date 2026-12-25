import { useState } from "react";
import { Card, Table, Form, Button, Alert } from "react-bootstrap";

const CategoryManager = ({user, categories, expenses, onAdd, onUpdate, onDelete}) => {
  // The name typed in the "New category" box
  const [newName, setNewName] = useState("");
  // The category being renamed, and the name typed for it
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  // The category that is asking "Delete?"
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // to prevent double clicking Save

  const showServerError = (error) => {
    console.error("Error saving category:", error);
    setError("Could not save the change.");
    setSaving(false);
  };

  // Return an error message, or "" if the name is fine
  // ownId is the category being renamed, so it is not compared with itself
  const checkName = (name, ownId) => {
    if (name === ""){
      return "Please enter a category name.";
    }
    const matches = categories.filter(
      (category) => category.id !== ownId && category.name.toLowerCase() === name.toLowerCase()
    );
    return matches.length > 0 ? "This category already exists." : "";
  }

  const handleAdd = () => {
    const name = newName.trim();
    const problem = checkName(name, null);
    setError(problem);
    if(problem){
      return;
    }
    setSaving(true);
    fetch("http://localhost:5050/categories", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({userId: user.id, name: name, isDefault: false}),
    })
      .then((response) => response.json())
      .then((savedCategory) => {
        onAdd(savedCategory);
        setNewName("");
        setSaving(false);
      })
      .catch(showServerError);
  };
  // Open the rename box for one category

  const startRename = (category) => {
    setError("");
    setEditId(category.id);
    setEditName(category.name);
  };

  const handleRename = (category) => {
    const name = editName.trim();
    const problem = checkName(name, category.id);
    setError(problem);
    if(problem){
      return;
    }

    fetch(`http://localhost:5050/categories/${category.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...category, name: name }),
    })
      .then((response) => response.json())
      .then((savedCategory) => {
        onUpdate(savedCategory);
        setEditId(null);
      })
      .catch(showServerError);
  };

  // Ask "Delete?" only if no expense uses this category
  const startDelete = (category) => {
    setError("");
    const used = expenses.filter((expense) => expense.categoryId === category.id);

    if (used.length > 0){
      setError(`Cannot delete ${category.name}. Expenses using it (including past weeks): ${used.length}.`);
      return;
    }
    setConfirmId(category.id);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5050/categories/${id}`, { method: "DELETE" })
      .then((response) => response.json())
      .then(() => {
        onDelete(id);
        setConfirmId(null);
      })
      .catch(showServerError);
  };

  // Choose what to show on the right side of a row for Buttons
  const showActions = (category) => {
    if(category.isDefault){
      return "Default";
    }
    if(editId === category.id){
      return (
        <>
          <Button size="sm" variant="dark" onClick={()=>handleRename(category)}>Save</Button>{" "}
          <Button size="sm" variant="outline-dark" onClick={()=>setEditId(null)}>Cancel</Button>
        </>
      );
    }
    if(confirmId === category.id){
      return(
        <>
          Delete?{" "}
          <Button size="sm" variant="danger" onClick={() => handleDelete(category.id)}>Yes</Button>{" "}
          <Button size="sm" variant="outline-dark" onClick={() => setConfirmId(null)}>No</Button>
        </>
      );
    }

    return (
      <>
        <Button size="sm" variant="outline-dark" onClick={() => startRename(category)}>Rename</Button>{" "}
        <Button size="sm" variant="outline-danger" onClick={() => startDelete(category)}>Delete</Button>
      </>
    );
  }; 

  return (
    <Card>
      <Card.Body>
        <Card.Title>Categories</Card.Title>

        <Form.Group className="mb-3" controlId="newCategory">
          <Form.Label>New category</Form.Label>
          <Form.Control type="text" maxLength={20} placeholder="e.g. Coffee" value={newName} onChange={(e) => setNewName(e.target.value)} />
        </Form.Group>
        <Button variant="dark" className="w-100 mb-3" onClick={handleAdd} disabled={saving}>Add category</Button>
        {error && <Alert variant="danger">{error}</Alert>}

        <Table responsive>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>
                  {editId === category.id ? (
                    <Form.Control type="text" maxLength={20} value={editName} onChange={(e) => setEditName(e.target.value)} />
                  ) : (
                    category.name
                  )}
                </td>
                <td>{showActions(category)}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <p>Default categories are shared by all users, so they cannot be renamed or deleted.</p>
      </Card.Body>
    </Card>
  );
};

export default CategoryManager;










