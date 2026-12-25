import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router";
import { Container, Alert } from "react-bootstrap";

import NavBar from "./components/NavBar";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Budget from "./pages/Budget";
import NotFound from "./pages/NotFound";
import getWeek from "./week";

/*
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
*/

function App() {
  // The logged-in user. null means nobody is logged in
  const [user, setUser] = useState(null);

  // Data from json-server
  const [ expenses, setExpenses ] = useState([]);
  const [ categories, setCategories ] = useState([]);
  const [ budgets, setBudgets ] = useState([]);

  // Used to show an error message
  const [ error, setError ] = useState("");

  const navigate = useNavigate();

  // Load all data when the app starts.
  useEffect(() => {
    // Nobody is logged in, so nothing to load
    if (!user) return;

    const showError = (error) => {
      console.error("Error loading data:", error);
      setError("Could not load your data.");
    };

    fetch("http://localhost:5050/expenses")
      .then((response) => response.json())
      .then((data) => setExpenses(data))
      .catch(showError);

    fetch("http://localhost:5050/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch(showError);
    
    fetch("http://localhost:5050/budgets")
      .then((response) => response.json())
      .then((data) => setBudgets(data))
      .catch(showError);
  }, [user]);

  // Called by Login page after a correct login or sign up
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    navigate("/");
  };

  // Called by the Log out button in the navbar
  const handleLogout = () => {
    setUser(null);
    setError("");
    navigate("/");
  }

  // Called after a new expense is saved in json-server
  const handleAddExpense = (savedExpense) => {
    setExpenses((prev) => [...prev, savedExpense]);
  };

  // Called after an edit expense is saved in json-server
  const handleUpdateExpense = (savedExpense) => {
    setExpenses((prev) => prev.map((expense) => (
      expense.id === savedExpense.id ? savedExpense : expense
    )));
  };

  // Called after an expense is deleted in json-server
  const handleDeleteExpense = (deletedId) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== deletedId));
  };

  // Called after the weekly limit is saved. Works for a new budget and a changed one
  const handleSaveBudget = (savedBudget) => {
    setBudgets((prev) => [...prev.filter((budget) => budget.id !== savedBudget.id), savedBudget]);
  };

  // Called after a category is added, renamed or deleted in json-server
  const handleAddCategory = (savedCategory) => {
    setCategories((prev) => [...prev, savedCategory]);
  }

  const handleUpdateCategory = (savedCategory) => {
    setCategories((prev) => prev.map((category) => (
      category.id === savedCategory.id ? savedCategory : category
    )));
  };

  const handleDeleteCategory = (deletedId) => {
    setCategories((prev) => prev.filter((category) => category.id !== deletedId));
  };

  // Show login page if not logged in
  if(!user){
    return <Login onLogin={handleLogin} />;
  }

  // keep only the data that belongs to the logged-in user (added for now for the prove of concept , these lines will not needed once the proper backend is setup)
  const myExpenses = expenses.filter((expense) => expense.userId === user.id);
  const myCategories = categories.filter((category) => category.isDefault || category.userId === user.id);
  const myBudgets = budgets.filter((budget) => budget.userId === user.id);

  // Keep only this week's expenses (Mon-Sun), newest first
  const { monday, sunday } = getWeek();
  const weekExpenses = myExpenses
    .filter((expense) => expense.date >= monday && expense.date <= sunday)
    .sort((a,b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));

  const expensesPage = (
    <Expenses
      user={user}
      expenses={weekExpenses}
      categories={myCategories}
      onAdd={handleAddExpense}
      onUpdate={handleUpdateExpense}
      onDelete={handleDeleteExpense}
    />
  );

  const budgetPage = (
    <Budget
      user={user}
      budget={myBudgets[0]}
      categories={myCategories}
      expenses={myExpenses}
      onSaveBudget={handleSaveBudget}
      onAddCategory={handleAddCategory}
      onUpdateCategory={handleUpdateCategory}
      onDeleteCategory={handleDeleteCategory}
    />
  );

  return (
    <>
      {/* The navbar is outside Routes, so it shows on every page */}
      <NavBar onLogout={handleLogout} />

      {/* Only this part changes when the URL changes */}
      <Container className="py-4">
        {error && <Alert variant="danger">{ error }</Alert>}
        {!error && (
          <Routes>
            <Route path="/" element={<Dashboard user={user} expenses={weekExpenses} categories={myCategories} budget={myBudgets[0]} onAdd={handleAddExpense} />} />
            <Route path="/expenses" element={expensesPage} />
            <Route path="/expenses/:id/edit" element={expensesPage} />
            <Route path="/budget" element={budgetPage} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </Container>
    </>
  );
};

export default App;
